import { mock } from 'node:test';
mock.timers.enable({apis:['Date'],now:new Date('2026-10-23T10:00:00Z').getTime()});
import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { questSchema, venueSchema, worldSchema } from "../schemas";
import { buildAgendaItems, getSchoolScopes, resolveSchoolScope } from "./agenda";
import { filterCatalog } from "../catalog-filters";
import { buildSiteScopeCards } from "../sites/scope-card";
import { buildScheduleBoardItem } from "./schedule-board";
import { parseOffersSnapshot } from "./snapshot-parse";
import { changeFinderState, finderAgeLabel, finderChoices, finderChoiceCount, finderItemMatches, finderQuery, groupFinderWeek, itemSchool, itemStudyYear, readFinderState } from "./course-finder";

const read = (path: string) => JSON.parse(fs.readFileSync(path, "utf8"));
const catalog = read("data/v2/catalog-snapshot.json");
const offers = parseOffersSnapshot(read("data/offers-snapshot.json"));
const quests = questSchema.array().parse(catalog.courses.map((quest: { slug: string }) => ({ ...quest, offers: offers.offersByQuest[quest.slug] ?? [] })));
const venues = venueSchema.array().parse(read("data/v2/map-snapshot.json").venues);
const items = buildAgendaItems({ quests, venues, worlds: worldSchema.array().parse(catalog.worlds) }).map(item => buildScheduleBoardItem(item, item.venue.schoolScopeSlug ?? item.venue.slug, new Date("2026-09-09")));
const all = readFinderState(new URLSearchParams());
const annual = items.filter(item => finderItemMatches(item, all));

test("catalogue and site choices require actual nonarchived groups in exact campus scope", () => {
  assert.deepEqual(filterCatalog(quests,venues,{format:"year"}).map(q=>q.slug),["shmi"]);
  assert.equal(filterCatalog(quests,venues,{school:"missing"}).length,0);
  assert.equal(filterCatalog(quests,venues,{school:"school-937",format:"year"})[0].offers.length,8);
  assert.equal(filterCatalog(quests,venues,{school:"school-2044",format:"year"})[0].offers.length,16);
  assert.ok(filterCatalog(quests,venues,{status:"archived"}).length>0);
  const cards=buildSiteScopeCards({scopes:getSchoolScopes(venues),quests,venues,worlds:worldSchema.array().parse(catalog.worlds)});
  assert.equal(cards.length,12);assert.equal(cards.filter(c=>c.courseSlugs.includes("shmi")).length,11);assert.equal(cards.reduce((sum,c)=>sum+c.shiftCount,0),100);
  assert.equal(cards.reduce((sum,c)=>sum+c.campuses.filter(v=>v.slug.startsWith("autumn-")).length,0),1);
  assert.equal(filterCatalog(quests,venues,{format:"intensive"}).flatMap(q=>q.offers).length,9);
  assert.ok(cards.every(c=>c.shiftCount>0));
});

test("compact URLs omit defaults and route identity while restoring exact state", () => {
  assert.equal(finderQuery(all), "");
  for (const route of [undefined, "school-2044"]) for (const query of ["", "view=wizard", "view=catalogue", "programme=shmi&level=1", "view=wizard&step=results&programme=shmi&level=1", "view=wizard&step=interest&method=age&age=11&completed=yes", "offer=year:К4063-26&view=wizard&grouping=programmes"]) {
    const state = readFinderState(new URLSearchParams(query), route);
    const compact = finderQuery(state, route);
    assert.deepEqual(readFinderState(new URLSearchParams(compact), route), state, compact);
    assert.ok(!compact.includes("=all") && !compact.includes("completed=no"));
    if (route) assert.ok(!compact.includes("school="));
  }
});

test("facets hide zero groups, preserve independent conditions and count identities", () => {
  assert.deepEqual(finderChoices(items, all, "programme", quests.map(q => q.slug)), ["shmi"]);
  const state = { ...all, school: "school-2044", programme: "shmi" };
  assert.deepEqual(finderChoices(items, state, "level", ["1", "2", "3"]), ["1"]);
  assert.ok(finderChoices(items, all, "school", ["school-2044", "school-937"]).includes("school-937"));
  assert.ok(finderChoices(items, all, "school", ["bm-base-moscow"]).includes("bm-base-moscow"));
  for (const key of ["school", "venue", "programme", "level", "age", "day"] as const) {
    const candidates = key === "school" ? ["school-2044", "school-1383"] : key === "venue" ? venues.map(v=>v.slug) : key === "programme" ? ["shmi", "projects"] : ["1", "2", "3", "11"];
    for (const value of finderChoices(items, state, key, candidates)) assert.ok(finderChoiceCount(items, state, key, value) > 0);
  }
  const withCampus = { ...state, venue: "school-2044-dmitrovskoe-169b" };
  assert.ok(finderChoiceCount(items, withCampus, "school", "school-1383") > 0);
  assert.equal(finderChoiceCount([...annual, ...annual], state, "school", "school-2044"), 16);
});

test("school QR starts at all campuses; general agenda is a full catalogue", () => {
  const qr = readFinderState(new URLSearchParams(), "school-2044");
  assert.equal(qr.view, "wizard"); assert.equal(qr.step, "campus"); assert.equal(qr.venue, "all");
  assert.equal(all.view, "catalogue");
  assert.equal(readFinderState(new URLSearchParams("view=wizard")).step, "school");
  assert.equal(resolveSchoolScope(venues, "2044")?.slug, "school-2044");
});
test("fixed route scope defeats conflicting queries, unknown IDs fail closed", () => {
  const fixed = readFinderState(new URLSearchParams("school=evil&venue=foreign&campus=other"), "school-2044", "school-2044-campus-169b");
  assert.equal(fixed.school, "school-2044"); assert.equal(fixed.venue, "school-2044-campus-169b");
  for (const query of ["school=missing", "venue=missing", "programme=missing"]) {
    assert.equal(items.filter(item => finderItemMatches(item, readFinderState(new URLSearchParams(query)))).length, 0);
  }
  assert.equal(readFinderState(new URLSearchParams(`school=${"x".repeat(1000)}`)).school.length, 160);
});
test("public selection roundtrips across views; campus changes retain other filters", () => {
  const state = readFinderState(new URLSearchParams("view=wizard&step=results&school=school-2044&venue=one&programme=shmi&level=2&age=11&day=3&grouping=programmes"));
  const next = changeFinderState(state, { venue: "two", view: "catalogue" });
  assert.equal(next.programme, "shmi"); assert.equal(next.age, "11"); assert.equal(next.day, "3"); assert.equal(next.level, "2");
  assert.deepEqual(readFinderState(new URLSearchParams(finderQuery(next))), next);
  assert.equal(changeFinderState(next, { school: "another" }).venue, "all");
  assert.equal(changeFinderState(next, { programme: "projects" }).level, "all");
});
test("direct offer skips questions; numeric parameters are allowlisted", () => {
  assert.equal(readFinderState(new URLSearchParams("view=wizard&offer=year:К1981-26&step=campus")).step, "results");
  const state = readFinderState(new URLSearchParams("age=-99&day=8&programme=shmi&level=2044"));
  assert.equal(state.age, "all"); assert.equal(state.day, "all"); assert.equal(state.level, "all");
});
test("91 current groups expand to 91 weekly slots; removed and replaced groups retain history", () => {
  assert.equal(annual.length, 91);
  const rows = groupFinderWeek(annual).flatMap(day => day.rows);
  assert.equal(rows.length, 91); assert.equal(new Set(rows.map(row => row.item.offer.id)).size, 91);
  assert.equal(new Set(rows.map(row => row.key)).size, 91);
  assert.deepEqual(rows.filter(row => row.item.offer.id === "year:К1981-26").map(row => row.key.split(":").slice(2, 3)[0]), []);
  assert.equal(new Set(annual.map(item => item.venue.slug)).size, 16);
  const registry=JSON.parse(fs.readFileSync('content/annual-mos-refresh.generated.json','utf8')) as {groups:Record<string,{status:string}>};
  assert.deepEqual(annual.filter(item => item.offer.annual?.admission === "closed").map(item=>item.offer.id).sort(),
    Object.entries(registry.groups).filter(([,g])=>g.status==='closed').map(([id])=>`year:${id}`).sort());
  assert.ok(annual.filter(item => item.offer.annual?.admission === "closed").every(item => item.status.label === "Приём уточняется"));
});
test("canonical programme registry includes empty programmes; study years never inferred", () => {
  assert.equal(quests.filter(quest => quest.format === "year").length, 4);
  for (const programme of ["projects", "it-academy", "olympiad-league"]) assert.equal(items.filter(item => finderItemMatches(item, { ...all, programme })).length, 0);
  // Owner confirms all 16 current school2044 groups are first year; exact mos cards
  // explicitly supply the ten school1383 years. Owner confirmed1212/937; the withdrawn875 ambiguous group is excluded.
  assert.deepEqual([1, 2, 3, null].map(year => annual.filter(item => itemStudyYear(item) === year).length), [67, 20, 4, 0]);
  assert.ok(annual.filter(item=>item.venue.schoolScopeSlug==='school-2044').every(item=>itemStudyYear(item)===1));
  assert.deepEqual(annual.filter(item=>itemStudyYear(item)===3).map(item=>item.offer.id).sort(),['year:К2376-26','year:К2380-26','year:К3126-26','year:К3127-26']);
});
test("age uses annual metadata, unknown bounds stay visible with explicit wording", () => {
  const original = annual[0]; assert.ok(original.offer.annual);
  const oneBound = { ...original, offer: { ...original.offer, annual: { ...original.offer.annual, ageMin: 8, ageMax: null } } };
  assert.equal(finderItemMatches(oneBound, { ...all, age: "7" }), false);
  assert.equal(finderItemMatches(oneBound, { ...all, age: "8" }), true);
  assert.match(finderAgeLabel(oneBound), /уточняется/);
  const unknown = { ...oneBound, offer: { ...oneBound.offer, annual: { ...oneBound.offer.annual, ageMin: null, ageMax: null } } };
  assert.equal(finderAgeLabel(unknown), "Возраст уточняется");
  assert.equal(finderItemMatches(unknown, { ...all, age: "12" }), true);
});
test("missing weekly slots stay unknown, not fabricated from compatibility times", () => {
  const item = { ...annual[0], offer: { ...annual[0].offer, weeklySlots: [] } };
  assert.equal(groupFinderWeek([item])[0].day, "Время уточняется");
  assert.equal(groupFinderWeek([item])[0].rows[0].start, null);
  assert.equal(finderItemMatches(item, { ...all, day: "2" }), false);
  assert.equal(groupFinderWeek([], "all").length, 0);
});
test("presentation changes keep selected offer, wizard completion roundtrips", () => {
  const selected = readFinderState(new URLSearchParams("view=wizard&step=results&offer=year:test&programme=shmi"));
  assert.equal(selected.completed, "yes");
  assert.equal(changeFinderState(selected, { grouping: "programmes" }).offer, "year:test");
  const catalogue = changeFinderState(selected, { view: "catalogue" });
  assert.equal(readFinderState(new URLSearchParams(finderQuery(catalogue))).completed, "yes");
  assert.equal(changeFinderState(selected, { day: "2" }).offer, "");
  assert.equal(changeFinderState(selected, { step: "campus" }).offer, "");
});
test("embedded catalogue and wizard transitions preserve their own compact URL defaults",()=>{
  const school="school-2044";
  const catalogue=readFinderState(new URLSearchParams(),school,undefined,true);
  assert.equal(catalogue.view,"catalogue");assert.equal(finderQuery(catalogue,school,undefined,true),"");
  const wizard=changeFinderState(catalogue,{view:"wizard",step:"campus"});
  const compact=finderQuery(wizard,school,undefined,true);
  assert.equal(compact,"view=wizard");
  assert.deepEqual(readFinderState(new URLSearchParams(compact),school,undefined,true),wizard);
});
test("archived annual rows are absent from choices but exact archived offer links remain readable",()=>{
  const archived={...annual[0],status:{...annual[0].status,isArchivedState:true}};
  assert.equal(finderChoiceCount([archived],all,"school",itemSchool(archived)),0);
  assert.equal(finderItemMatches(archived,all),false);
  assert.equal(finderItemMatches(archived,{...all,offer:archived.offer.id}),true);
});


test('dedicated annual routes start wizard but saved selections and embedded schedules retain results',()=>{
 const q=new URLSearchParams();assert.equal(readFinderState(q,undefined,undefined,false,true).view,'wizard');
 assert.equal(readFinderState(q,'school-2044','school-2044-dmitrovskoe-169b',false,true).step,'interest');
 assert.equal(readFinderState(new URLSearchParams('age=9'),undefined,undefined,false,true).step,'results');
 assert.equal(readFinderState(q,undefined,undefined,true,true).view,'catalogue');
});

test('wizard defaults roundtrip catalogue escape and exact campus interest',()=>{
 for(const [school,venue] of [[undefined,undefined],['school-2044','school-2044-dmitrovskoe-169b']] as const){
 const initial=readFinderState(new URLSearchParams(),school,venue,false,true);
 for(const state of [initial,changeFinderState(initial,{view:'catalogue',step:'results'})]){
 assert.deepEqual(readFinderState(new URLSearchParams(finderQuery(state,school,venue,false,true)),school,venue,false,true),state);
 }
 }
});

test("1539 Thursday groups keep their own campus, age filter and preliminary booking", () => {
  const venue = "school-1539-staroalekseevskaya-1";
  const state = { ...all, school: "school-1539", venue, programme: "shmi", level: "1", day: "4" };
  const rows = items.filter(item => finderItemMatches(item, { ...state, age: "13" }));
  assert.deepEqual(rows.map(item => [item.offer.startTime, item.offer.endTime]), [
    ["14:30", "15:15"], ["15:30", "16:15"], ["16:30", "17:15"], ["17:30", "18:15"],
  ]);
  assert.equal(items.filter(item => finderItemMatches(item, { ...state, age: "14" })).length, 0);
  for (const item of rows) {
    assert.equal(item.teacherName, "Мартынова Анна Александровна");
    assert.equal(item.timelineDateLabel, "Начало 24.12.2026");
    assert.equal(item.bookingMode.kind, "waitlist");
    assert.equal(item.capacity, null);
    assert.equal(item.offer.mosBookingUrl, null);
  }
});

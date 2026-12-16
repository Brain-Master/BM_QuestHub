import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { questSchema, venueSchema, worldSchema } from "../schemas";
import { getSchoolScopes } from "./agenda";
import { buildSiteScopeCards } from "../sites/scope-card";
import { getScheduleBookingMode, getScheduleDisplayStatus, getScheduleCapacity, resolveScheduleStatusKey } from "./schedule-board";
import { projectAnnualWorkspace } from "../year-schedule";
import { offersSnapshotV1ToScheduleV2 } from "../data/v2/v1-to-v2";
import { scheduleV2ToOffersSnapshotV1 } from "../data/v2/v2-to-v1";
import { scheduleSnapshotV2Schema } from "../data/v2/site-snapshot";
import { parseOffersSnapshot, isUsableOffersSnapshot } from "./snapshot-parse";
import { weeklySlotSchema, annualMetadataSchema, annualMosRefreshSchema, annualBookingNeedsReview } from "./annual-schedule";
import { fetchOffersSnapshotClient, publicOffersSnapshotUrl } from "./snapshot-client";
import {schoolProfiles} from "../../content/school-profiles";

const read = (file: string) => JSON.parse(fs.readFileSync(file, "utf8"));
const snapshot = parseOffersSnapshot(read("data/offers-snapshot.json"));
const venues = venueSchema.array().parse(read("data/v2/map-snapshot.json").venues);
const quests = questSchema.array().parse(read("data/v2/catalog-snapshot.json").courses.map((q: {slug:string}) => ({...q, offers:snapshot.offersByQuest[q.slug]??[]})));
test("school profiles retain exact-campus sourced media; base and2103 await real photos",()=>{
  assert.equal(Object.keys(schoolProfiles).length,13);
  let campuses=0;
  for(const [id,profile] of Object.entries(schoolProfiles)){
    if(id==='bm-base-moscow'){assert.equal(profile.preparing,false);assert.equal(profile.nameSource,'owner:2026-10-18');continue;}
    assert.ok(profile.nameSource.startsWith('https://'));assert.ok(fs.existsSync(`public${profile.logoUrl}`));
    assert.ok(!profile.logoUrl.includes('/venues/logos/'));
    for(const [slug,campus] of Object.entries(profile.campuses)){
      campuses++;const venue=venues.find(v=>v.slug===slug);assert.ok(venue,slug);
      assert.equal(venue.schoolScopeSlug,id);assert.equal(venue.address,campus.address);
      assert.equal(venue.latitude,campus.latitude);assert.equal(venue.longitude,campus.longitude);
      if(['school-2103-golubinskaya-5k4','autumn-2026-2044-dolgoprudnaya-16-venue'].includes(slug)) assert.equal(venue.photos.length,0,'no invented photo of a different campus');
      else {assert.ok(campus.photoUrl&&fs.existsSync(`public${campus.photoUrl}`));assert.equal(venue.photos?.[0]?.url,campus.photoUrl);}
    }
  }
  assert.equal(campuses,21);
});
test('owner-confirmed teachers replace portal placeholders in seven1212 groups and pin school17 by study year',()=>{
  const annual=snapshot.offersByQuest.shmi;
  const school1212=annual.filter(o=>o.venueSlug.startsWith('school-1212-'));
  const school17=annual.filter(o=>o.venueSlug.startsWith('school-17-'));
  assert.equal(school1212.length,7);assert.equal(school17.length,6);
  for(const o of [...school1212,...school17]){
    const teacher=o.venueSlug.startsWith('school-17-')&&o.annual?.studyYear===1?'Мартынова Анна Александровна':'Толмачева Василиса Владимировна';
    assert.equal(o.annual?.teacher,teacher);assert.equal(o.scheduleCard?.teacherName,teacher);
  }
  const original=read('content/year-schedule.generated.json');
  assert.ok(original.groups.some((g:{teacher:string})=>g.teacher?.includes('Васильев')),'raw source is preserved');
  const base=venues.find(v=>v.slug==='bm-base-moscow');assert.ok(base);
  assert.equal(base.name,'Мехвариум — база BrainMaster');assert.equal(base.address,'Рязанский проспект, 38');
  assert.doesNotMatch(base.entranceNote??'',/ещё не открыта/);assert.match(base.contactNote??'',/25 октября 2026/);
  assert.equal(quests.filter(q=>q.activeInCampaign).flatMap(q=>q.offers).filter(o=>o.venueSlug===base.slug&&!['finished','cancelled'].includes(resolveScheduleStatusKey(o))).length,3);
  assert.equal(base.photos.length,0);assert.equal(base.logoUrl,'/sites/bm-base-moscow/mechvarium-mark.svg');
  const mark=fs.readFileSync(`public${base.logoUrl}`,'utf8');
  assert.match(mark,/viewBox="0 0 160 160"/);assert.match(mark,/Мехвариум/);
  assert.doesNotMatch(mark,/<script|<image|<foreignObject|\shref=/i);
});
test("reviewed profiles retain context;937 district is clarified from its exact address",()=>{
  for(const [slug,context] of Object.entries({
    'school-1383-verkhnie-likhobory':{district:'Бескудниковский'},
    'school-1517-narodnoe-opolchenie':{district:'Хорошёво-Мнёвники'},
    'school-937-orekhovo':{district:'Орехово-Борисово Северное'},
    'mduc-ekt-odesskaya':{metro:'Каховская',district:'Зюзино'},
    'mduc-ekt-mosfilmovskaya':{metro:'Минская',district:'Раменки'},
  }))for(const [key,value] of Object.entries(context))assert.equal(venues.find(v=>v.slug===slug)?.[key as 'metro'|'district'],value,`${slug}.${key}`);
});

test("shared catalogue projects all annual groups and exact campuses", () => {
  const view = projectAnnualWorkspace(quests, venues);
  assert.equal(view.groups.length,84);
  assert.equal(view.groups.flatMap(g=>g.slots).length,84);
  assert.equal(view.locations.length,14);
  const registry=annualMosRefreshSchema.parse(read('content/annual-mos-refresh.generated.json'));
  assert.deepEqual(view.groups.filter(g=>g.status==="closed").map(g=>g.id).sort(),
    Object.entries(registry.groups).filter(([,g])=>g.status==='closed').map(([id])=>id).sort());
  assert.equal(quests.filter(q=>q.format==="year").length,4);
  for(const location of view.locations) {
    if(location.address === "Долгопрудная аллея, 16") {assert.equal(location.latitude,undefined);assert.equal(location.longitude,undefined);continue;}
    assert.ok(location.schoolScopeSlug);
    assert.ok(location.latitude && location.latitude>55 && location.latitude<57);
    assert.ok(location.longitude && location.longitude>37 && location.longitude<39);
  }
  for(const group of view.groups.filter(g=>g.limitedSource)) {
    assert.equal(group.totalSeats,null);
    assert.equal(group.freeSeats,null);
  }
});

test("reviewed school2044 identity and both exact campus coordinates survive compilation",()=>{
  const school=venues.filter(v=>v.schoolScopeSlug==='school-2044'&&v.slug.startsWith('school-2044-dmitrovskoe-'));
  assert.equal(school.length,2);
  for(const v of school){assert.match(v.name,/имени Героя Советского Союза А\. М\. Серебрякова/);assert.equal(v.displayName,v.name);assert.equal(v.photos.length,1);assert.equal(v.metro,'Физтех');assert.match(v.logoUrl??'',/school-2044\/logo-original/);}
  assert.deepEqual(school.map(v=>[v.latitude,v.longitude]),[[55.932261,37.541054],[55.927015,37.542641]]);
});
test("live registry validates 98 exact distinct identities, preserves 8 unresolved groups without claiming success",()=>{
  const r=annualMosRefreshSchema.parse(read('content/annual-mos-refresh.generated.json'));
  assert.equal(Object.keys(r.groups).length,98);assert.equal(new Set(Object.values(r.groups).map(g=>g.cardId)).size,98);
  assert.equal(r.expectedGroups,106);assert.equal(r.ok,false);
  const updated=snapshot.offersByQuest.shmi.filter(o=>o.annual?.refreshedAt);
  assert.equal(updated.length,98);
  for(const o of updated){assert.equal(o.annual?.linkKind,'card');assert.match(o.mosBookingUrl??'',/^https:\/\/www\.mos\.ru\/pgu2\/activity\/card\/\d+$/);assert.ok(o.annual?.groupCode);assert.notEqual(o.annual?.lessonPrice,null);}
  assert.equal(annualMosRefreshSchema.safeParse({...r,ok:true}).success,false);
  assert.equal(annualMetadataSchema.safeParse({...updated[0].annual,ageMin:14,ageMax:7}).success,false);
  const unresolved=snapshot.offersByQuest.shmi.filter(o=>o.annual?.refreshError==='MOS_GROUP_NOT_FOUND');
  assert.equal(unresolved.length,8);
  for(const o of unresolved){assert.equal(o.scheduleCard?.isArchived,true);assert.equal(getScheduleBookingMode(o,'Идёт набор').kind,'disabled');}
  for(const code of ['MOS_AMBIGUOUS_GROUP','MOS_GROUP_MISMATCH','MOS_CARD_MISMATCH','MOS_LISTING_MISMATCH','MOS_IDENTITY_CHANGED','MOS_LOCATION_REVIEW_REQUIRED','MOS_FUTURE_UNKNOWN_ERROR']){
    assert.equal(annualBookingNeedsReview({refreshError:code}),true);
    const o={...updated[0],annual:{...updated[0].annual!,refreshError:code}};
    assert.deepEqual(getScheduleBookingMode(o,'Идёт набор'),{kind:'mos',label:'Записаться на mos.ru',url:o.mosBookingUrl});
  }
  for(const code of ['MOS_TIMEOUT','MOS_HTTP_503','MOS_PARTIAL_FIELDS'])assert.equal(annualBookingNeedsReview({refreshError:code}),false);
});

test("V1/V2 round trip preserves all weekly slots and dated metadata", () => {
  // Validate new annual events through V2. Legacy media paths use the V1
  // compatibility loader and do not satisfy V2's absolute-URL media contract.
  const v2 = scheduleSnapshotV2Schema.parse(offersSnapshotV1ToScheduleV2({...snapshot,offersByQuest:{shmi:snapshot.offersByQuest.shmi}}));
  const roundTrip = scheduleV2ToOffersSnapshotV1(v2);
  for (const original of snapshot.offersByQuest.shmi) {
    const restored = roundTrip.offersByQuest.shmi.find(o=>o.id===original.id);
    assert.deepEqual(restored?.weeklySlots,original.weeklySlots);
    assert.deepEqual(restored?.annual,original.annual);
    assert.equal(v2.events.find(e=>e.id===original.id)?.registration.allowBooking,!original.preliminary && original.annual?.admission!=="closed");
  }
});

test("negative boundary: malformed slots and orphan campus fail", () => {
  for(const slot of [{weekday:"Tomorrow",start:"10:00",end:"11:00"},{weekday:"Среда",start:"12:00",end:"11:00"}]) assert.equal(weeklySlotSchema.safeParse(slot).success,false);
  assert.throws(()=>projectAnnualWorkspace(quests,[]),/Unknown location/);
});

test("shared site/map selectors include all annual campuses and closed groups cannot book", () => {
  const cards=buildSiteScopeCards({scopes:getSchoolScopes(venues),quests,venues,worlds:worldSchema.array().parse(read("data/v2/catalog-snapshot.json").worlds)});
  const annual=projectAnnualWorkspace(quests,venues);
  assert.equal(new Set(annual.locations.map(l=>l.schoolScopeSlug)).size,10);
  for(const location of annual.locations) {
    const card=cards.find(c=>c.slug===location.schoolScopeSlug);
    assert.ok(card);
    assert.ok(card.courseSlugs.includes("shmi"));
    assert.ok(card.campuses.some(c=>c.slug===location.id && (location.address==="Долгопрудная аллея, 16" ? c.latitude===undefined&&c.longitude===undefined : c.latitude&&c.longitude)));
  }
  for(const offer of snapshot.offersByQuest.shmi) {
    if(offer.annual?.admission==="closed") {
      const fresh={...offer,annual:{...offer.annual,refreshedAt:'2026-09-24T10:00:00.000Z',refreshError:undefined}};
      const now=new Date('2026-09-24T10:01:00.000Z');
      assert.equal(getScheduleDisplayStatus(fresh,now),"Приём закрыт");
      assert.equal(getScheduleBookingMode(fresh,"Приём закрыт",undefined,now).kind,"disabled");
    }
    if(offer.annual?.limitedSource) assert.equal(getScheduleCapacity(offer),null);
  }
});

test("valid empty snapshot differs from unavailable data", () => {
  assert.equal(isUsableOffersSnapshot(parseOffersSnapshot({version:1,generatedAt:"2026-09-08T00:00:00Z",offersByQuest:{}})),true);
  assert.equal(isUsableOffersSnapshot(parseOffersSnapshot({broken:true})),false);
});

test("local preview URL, failed fetch and successful empty response", async () => {
  const old=process.env.NEXT_PUBLIC_OFFERS_SNAPSHOT_URL, originalFetch=globalThis.fetch;
  try {
    process.env.NEXT_PUBLIC_OFFERS_SNAPSHOT_URL="/data/offers-snapshot.json";
    assert.equal(publicOffersSnapshotUrl(),"/data/offers-snapshot.json");
    globalThis.fetch=async()=>new Response("private diagnostic",{status:503});
    await assert.rejects(fetchOffersSnapshotClient(),/Не удалось обновить расписание/);
    globalThis.fetch=async()=>Response.json({version:1,generatedAt:"2026-09-08T00:00:00Z",offersByQuest:{}});
    assert.equal(isUsableOffersSnapshot(await fetchOffersSnapshotClient()),true);
    for(const url of ["javascript:alert(1)","http://example.com/data.json","//example.com/data.json"]) {
      process.env.NEXT_PUBLIC_OFFERS_SNAPSHOT_URL=url;
      assert.throws(publicOffersSnapshotUrl);
    }
  } finally {
    globalThis.fetch=originalFetch;
    if(old===undefined)delete process.env.NEXT_PUBLIC_OFFERS_SNAPSHOT_URL; else process.env.NEXT_PUBLIC_OFFERS_SNAPSHOT_URL=old;
  }
});

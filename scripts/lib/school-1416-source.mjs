/** Reviewed append-only public source transition; source portal teacher is retained. */
import {digest} from './school-2103-source.mjs';
import {canonical} from './school-2103-replacement-source.mjs';
import {validateProjectedMosCard} from './mos-annual-cards.mjs';
export const school1416Base='69b98107c8603394d147df44ad30c13530879cc3842d191f1eecb236cca2a6cb';
export const school1416Identities=[["К4387-26", "1108151", "2605377", "13:45", "14:30"], ["К4388-26", "1108153", "2605377", "14:40", "15:25"], ["К4389-26", "1108156", "2605377", "15:35", "16:20"], ["К4390-26", "1108157", "2605377", "16:30", "17:15"]];
const rawKeys=['groupCode','listingId','title','locationId','teacher','status','totalSeats','freeSeats','ageMin','ageMax','lessonPrice','coursePrice','courseStart','courseEnd','slots','link'];
export function composeSchool1416(base, addition) {
  if (base.sourceSha256 !== school1416Base ||
      digest(canonical(base)) !== "cfee24961343f7642a227cc5db8819df925514ba899d2b1ce8d57028d46d622f") {
    throw Error("SCHOOL1416_BASE_MISMATCH");
  }
  const location = addition.location;
  if (addition.version !== 1 || addition.groups.length !== 4 ||
      location.id !== "LOC-015" || location.address !== "г. Москва, Новгородская ул., д. 12" ||
      location.school !== "Школа № 1416 «Лианозово»" || location.metro !== "Алтуфьево" ||
      base.locations.some(row => row.id === location.id)) {
    throw Error("SCHOOL1416_SOURCE_INVALID");
  }
  const groups = school1416Identities.map(([code, card, listing, start, end], index) => {
    const group = addition.groups[index];
    validateProjectedMosCard(group);
    if (group.groupCode !== code || group.cardId !== card || group.listingId !== listing ||
        group.locationId !== location.id || group.address !== location.address ||
        !group.organization.includes("Школа № 1416") ||
        group.courseStart !== "2026-12-10" || group.courseEnd !== "2027-05-27" ||
        group.admissionEnd !== "2027-05-26" || group.lessonPrice !== 1000 || group.coursePrice !== 24000 ||
        JSON.stringify(group.slots) !== JSON.stringify([{weekday:"Четверг", start, end}]) ||
        base.groups.some(row => row.id === code || row.link === group.link)) {
      throw Error("SCHOOL1416_GROUP_MISMATCH");
    }
    const sourceFields = Object.fromEntries(rawKeys.map(key => [key, group[key]]));
    return { id: code, programme: "shmi", ...sourceFields, linkKind: "card", limitedSource: false };
  });
  return {
    ...structuredClone(base),
    sourceSha256: digest(canonical({version:1, base, addition})),
    locations: [...base.locations, location],
    groups: [...base.groups, ...groups],
  };
}

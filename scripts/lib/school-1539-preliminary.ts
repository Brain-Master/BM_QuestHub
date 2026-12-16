import source from "../../apps/web/content/school-1539-staroalekseevskaya-preliminary.json";
import { getSchoolProfile } from "../../apps/web/content/school-profiles";
import { venueOfferSchema, venueSchema } from "../../apps/web/lib/schemas";

export const preliminary1539ReviewedAt = `${source.reviewedOn}T00:00:00.000Z`;

export function preliminary1539Venue() {
  const school = getSchoolProfile(source.schoolSlug);
  if (!school) throw Error("Missing preliminary School 1539 campus profile");
  return venueSchema.parse({
    slug: source.venueSlug,
    schoolScopeSlug: source.schoolSlug,
    name: school.name,
    type: "school",
    city: "moscow",
    district: "Алексеевский",
    address: source.address,
    listedOnSites: true,
    logoUrl: "/icon.png",
    directions: [],
    photos: [],
    entranceNote: "Кабинет и порядок прохода уточняются.",
  });
}

export function preliminary1539Offers() {
  const start = source.firstLesson.split("-").reverse().join(".");
  const dateLabel = `Начало ${start}`;
  const priceLabel = `${source.lessonPrice.toLocaleString("ru-RU")} ₽ за занятие`;
  const note = `В группе до ${source.capacity} человек. Кабинет, дату окончания и полную стоимость курса уточняем.`;
  const status = "Скоро старт";
  const title = "ШМИ-1 · 1-й год";

  return source.slots.map(slot => {
    const id = `preliminary:${source.venueSlug}:shmi1:thu-${slot.start.replace(":", "")}`;
    const hours = `${slot.start}–${slot.end}`;
    return venueOfferSchema.parse({
      id,
      venueSlug: source.venueSlug,
      preliminary: true,
      shiftLabel: title,
      // Snapshot ISO dates are paired. Publish the known start in the date labels.
      startDate: "",
      endDate: "",
      startTime: slot.start,
      endTime: slot.end,
      weeklySlots: [{ weekday: source.weekday, ...slot }],
      daySchedule: `${source.weekday} ${hours}`,
      dateRange: dateLabel,
      priceLabel,
      mosBookingUrl: null,
      sheetStatus: status,
      scheduleCard: {
        displayTitle: title,
        description: "Электроника, 3D-моделирование, робототехника и программирование. Одно занятие в неделю, 45 минут.",
        teacherName: source.teacher,
        ageLabel: source.ageLabel,
        shortDate: dateLabel,
        timelineDate: dateLabel,
        status,
        registrationChannel: "brainmaster",
        allowPreliminaryRegistration: true,
        variants: [{ id: `${id}:main`, type: "Годовая группа", time: hours, priceLabel, ageLabel: source.ageLabel, note }],
      },
    });
  });
}

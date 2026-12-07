import { OfferBookingAction } from "@/components/offer-booking-action";
import { SCHEDULE_CTA } from "@/lib/offers/schedule-dictionaries";
import type { Venue } from "@/lib/schemas";

const venue: Venue = {
  slug: "school-1416-novgorodskaya-12",
  schoolScopeSlug: "school-1416",
  name: "Школа №1416 · Новгородская ул., 12 · каб. 318",
  address: "Новгородская ул., 12, кабинет 318",
  type: "school",
  directions: [],
  photos: [],
  listedOnSites: true,
};

const groups = [
  { id: "school-1416-shmi-1-2026-g1", start: "13:45", end: "14:30" },
  { id: "school-1416-shmi-1-2026-g2", start: "14:40", end: "15:25" },
  { id: "school-1416-shmi-1-2026-g3", start: "15:35", end: "16:20" },
  { id: "school-1416-shmi-1-2026-g4", start: "16:30", end: "17:15" },
];

export function School1416PreliminarySchedule() {
  return (
    <section id="school-1416-schedule" aria-labelledby="school-1416-schedule-title" className="my-6 scroll-mt-24 rounded-3xl border border-white/10 bg-card/50 p-5 sm:p-6">
      <p className="text-sm font-medium text-primary">Предварительное расписание</p>
      <h2 id="school-1416-schedule-title" className="mt-2 font-heading text-2xl font-semibold">ШМИ‑1 · Школа №1416</h2>
      <p className="mt-2">Новгородская ул., 12 · каб. 318 · Любченко Марина Викторовна</p>
      <p className="mt-2 text-sm text-muted-foreground">По четвергам, с 10 декабря 2026 по 31 мая 2027. Для детей 6–13 лет (1–6 классы). До 12 детей в группе, 1 000 ₽ за занятие.</p>
      <p className="mt-2 text-sm">Выберите группу и оставьте предварительную заявку. BrainMaster свяжется с вами по поводу оформления.</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {groups.map(({ id, start, end }, index) => (
          <li key={id} data-group-id={id} className="rounded-xl border border-white/10 px-4 py-3">
            Группа {index + 1} · <time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time>
            <OfferBookingAction
              className="mt-3"
              quest={{ slug: "shmi", title: `ШМИ‑1 · Школа №1416 · Группа ${index + 1}` }}
              venue={venue}
              schoolSlug="school-1416"
              offer={{
                id,
                venueSlug: venue.slug,
                shiftLabel: `Группа ${index + 1}`,
                startDate: "2026-12-10",
                endDate: "2027-05-31",
                startTime: start,
                endTime: end,
                dateRange: "10.12.2026–31.05.2027",
                daySchedule: `Группа ${index + 1} · четверг, ${start}–${end}`,
                priceLabel: "1 000 ₽ за занятие",
              }}
              variant={{
                id,
                type: `Группа ${index + 1}`,
                time: `Четверг, ${start}–${end}`,
                priceLabel: "1 000 ₽ за занятие",
                registrationChannel: "brainmaster",
                allowPreliminaryRegistration: true,
                bookingMode: { kind: "waitlist", label: SCHEDULE_CTA.preliminary },
              }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

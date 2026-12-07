const bookingUrl = "https://www.mos.ru/pgu2/activity/card/1108153";

const groups = [
  { id: "school-1416-shmi-1-2026-g1", code: "К4387-26", start: "13:45", end: "14:30" },
  { id: "school-1416-shmi-1-2026-g2", code: "К4388-26", start: "14:40", end: "15:25" },
  { id: "school-1416-shmi-1-2026-g3", code: "К4389-26", start: "15:35", end: "16:20" },
  { id: "school-1416-shmi-1-2026-g4", code: "К4390-26", start: "16:30", end: "17:15" },
];

export function School1416PreliminarySchedule() {
  return (
    <section id="school-1416-schedule" aria-labelledby="school-1416-schedule-title" className="my-6 scroll-mt-24 rounded-3xl border border-white/10 bg-card/50 p-5 sm:p-6">
      <p className="text-sm font-medium text-primary">Идёт набор на mos.ru</p>
      <h2 id="school-1416-schedule-title" className="mt-2 font-heading text-2xl font-semibold">ШМИ‑1 · Школа №1416</h2>
      <p className="mt-2">Новгородская ул., 12 · каб. 318 · Любченко Марина Викторовна</p>
      <p className="mt-2 text-sm text-muted-foreground">По четвергам, с 10 декабря 2026 по 27 мая 2027. Для детей 6–13 лет (1–6 классы). До 12 детей в группе, 1 000 ₽ за занятие, 24 000 ₽ за курс.</p>
      <p className="mt-2 text-sm">На mos.ru откроется общая карточка с кодом ДО 2605377. Выберите в ней группу по коду и времени ниже. Приём заявлений до 26 мая 2027 года.</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {groups.map(({ id, code, start, end }, index) => (
          <li key={id} data-group-id={id} className="rounded-xl border border-white/10 px-4 py-3">
            Группа {index + 1} · <time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time>
            <p className="mt-1 text-sm text-muted-foreground">Код группы {code}</p>
            <a
              className="mt-2 inline-flex min-h-11 items-center text-primary underline"
              href={bookingUrl}
              aria-label={`Записаться на mos.ru · группа ${index + 1} · ${code} · ${start}–${end}`}
            >
              Записаться на mos.ru
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

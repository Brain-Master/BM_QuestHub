const groups = [
  { start: "14:00", end: "14:45" },
  { start: "15:00", end: "15:45" },
  { start: "16:00", end: "16:45" },
  { start: "17:00", end: "17:45" },
];

export function School1416PreliminarySchedule() {
  return (
    <section id="school-1416-schedule" aria-labelledby="school-1416-schedule-title" className="my-6 scroll-mt-24 rounded-3xl border border-white/10 bg-card/50 p-5 sm:p-6">
      <p className="text-sm font-medium text-primary">Предварительное расписание</p>
      <h2 id="school-1416-schedule-title" className="mt-2 font-heading text-2xl font-semibold">ШМИ‑1 · Школа №1416</h2>
      <p className="mt-2">Новгородская ул., 12 · Любченко Марина Викторовна</p>
      <p className="mt-2 text-sm text-muted-foreground">По четвергам. Плановое начало — 10 декабря 2026 года. До 12 детей в группе, 1 000 ₽ за занятие.</p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {groups.map(({ start, end }, index) => (
          <li key={start} className="rounded-xl border border-white/10 px-4 py-3">
            Группа {index + 1} · <time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}

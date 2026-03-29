export function getStartOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay() || 7; // dimanche = 7

  // 👉 on enlève les jours correctement
  d.setDate(d.getDate() - (day - 1));

  // reset heure
  d.setHours(0, 0, 0, 0);

  return d;
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function isSameWeek(date: Date, weekStart: Date): boolean {
  const start = getStartOfWeek(date);
  return start.getTime() === weekStart.getTime();
}
export function toDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function yesterdayKey(from: Date = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() - 1);
  return toDateKey(d);
}

export function formatFriendlyDate(dateKey: string): string {
  const date = new Date(`${dateKey}T00:00:00`);
  return date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
}

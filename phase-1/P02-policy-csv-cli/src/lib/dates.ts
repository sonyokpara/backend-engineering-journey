/**
 * True only for a real date written as YYYY-MM-DD
 */
export function isIsoDate(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const d = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === text; // survives the roundtrip
}

export function monthKey(day: Date): string {
  const mm = String(day.getMonth() + 1).padStart(2, "0");
  return `${day.getFullYear()}-${mm}`;
}

export function toIsoDate(day: Date): string {
  return `${monthKey(day)}-${String(day.getDate()).padStart(2, "0")}`;
}

export function daysBetween(from: string, to: string): number {
  const ms = Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

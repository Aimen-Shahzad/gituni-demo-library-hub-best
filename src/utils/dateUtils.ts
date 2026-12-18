const MS_PER_DAY = 86_400_000;

export function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

export function formatDate(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  return date.toISOString().slice(0, 10);
}

export function isOverdue(
  dueAt: Date | string,
  returnedAt?: Date | string | null,
): boolean {
  if (returnedAt) {
    return false;
  }
  const dueDate = dueAt instanceof Date ? dueAt : new Date(dueAt);
  return dueDate.getTime() < Date.now();
}

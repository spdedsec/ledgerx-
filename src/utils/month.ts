import { addMonths, format, parse } from 'date-fns';

/** month key format: 'yyyy-MM' */
export function shiftMonth(monthKey: string, delta: number): string {
  const date = parse(monthKey, 'yyyy-MM', new Date());
  return format(addMonths(date, delta), 'yyyy-MM');
}

export function formatMonthLabel(monthKey: string): string {
  const date = parse(monthKey, 'yyyy-MM', new Date());
  return format(date, 'MMMM yyyy');
}

/** Returns `count` month keys ending at (and excluding) the given month, oldest first. */
export function precedingMonths(monthKey: string, count: number): string[] {
  const months: string[] = [];
  for (let i = count; i >= 1; i--) {
    months.push(shiftMonth(monthKey, -i));
  }
  return months;
}

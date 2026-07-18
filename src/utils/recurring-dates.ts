import { addWeeks, addMonths, addQuarters, addYears } from 'date-fns';
import type { RecurringFrequency } from '@/types/entities.types';

export function advanceByFrequency(date: Date, frequency: RecurringFrequency): Date {
  switch (frequency) {
    case 'weekly':
      return addWeeks(date, 1);
    case 'monthly':
      return addMonths(date, 1);
    case 'quarterly':
      return addQuarters(date, 1);
    case 'yearly':
      return addYears(date, 1);
  }
}

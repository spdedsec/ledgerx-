import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/database/db';
import { recurringService } from '@/services/recurring.service';

export function useRecurringPayments() {
  const items = useLiveQuery(() => db.recurringPayments.orderBy('nextDueDate').toArray(), []);
  return { items: items ?? [], isLoading: items === undefined };
}

export function useDueRecurringPayments() {
  const items = useLiveQuery(() => recurringService.getDue(), []);
  return { items: items ?? [], isLoading: items === undefined };
}

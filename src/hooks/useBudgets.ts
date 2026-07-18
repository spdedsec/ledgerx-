import { useLiveQuery } from 'dexie-react-hooks';
import { budgetsService } from '@/services/budgets.service';

export function useBudgetStatus(month: string) {
  const status = useLiveQuery(() => budgetsService.getStatusForMonth(month), [month]);
  return { status: status ?? [], isLoading: status === undefined };
}

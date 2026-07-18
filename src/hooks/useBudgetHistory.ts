import { useLiveQuery } from 'dexie-react-hooks';
import { budgetsService } from '@/services/budgets.service';

export interface MonthHistoryEntry {
  month: string;
  budgetAmount: number | null;
  spent: number;
  isOverspent: boolean;
}

export function useBudgetHistory(months: string[]) {
  const history = useLiveQuery(async () => {
    const results: MonthHistoryEntry[] = [];
    for (const month of months) {
      const statuses = await budgetsService.getStatusForMonth(month);
      const overall = statuses.find((s) => s.budget.categoryId === null);
      if (overall) {
        results.push({
          month,
          budgetAmount: overall.budget.amount,
          spent: overall.spent,
          isOverspent: overall.isOverspent,
        });
      } else {
        const categorySpent = statuses.reduce((sum, s) => sum + s.spent, 0);
        results.push({ month, budgetAmount: null, spent: categorySpent, isOverspent: false });
      }
    }
    return results;
  }, [months.join(',')]);

  return { history: history ?? [], isLoading: history === undefined };
}

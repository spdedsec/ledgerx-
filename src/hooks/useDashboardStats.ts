import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/database/db';
import { currentMonthKey } from '@/utils/format';

export interface DashboardStats {
  balance: number;
  monthIncome: number;
  monthExpenses: number;
  netCashFlow: number;
  lifetimeSavings: number;
}

export function useDashboardStats(): { stats: DashboardStats | undefined; isLoading: boolean } {
  const stats = useLiveQuery(async () => {
    const [accounts, transactions] = await Promise.all([
      db.accounts.toArray(),
      db.transactions.toArray(),
    ]);

    const active = transactions.filter((t) => !t.isDeleted);
    const month = currentMonthKey();
    const monthTx = active.filter((t) => t.date.startsWith(month));

    const monthIncome = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const monthExpenses = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const lifetimeIncome = active.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const lifetimeExpenses = active.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

    return {
      balance: accounts.reduce((s, a) => s + a.balance, 0),
      monthIncome,
      monthExpenses,
      netCashFlow: monthIncome - monthExpenses,
      lifetimeSavings: lifetimeIncome - lifetimeExpenses,
    };
  }, []);

  return { stats, isLoading: stats === undefined };
}

import { useLiveQuery } from 'dexie-react-hooks';
import { subDays, subWeeks, subMonths, startOfWeek, format, isWithinInterval } from 'date-fns';
import { db } from '@/database/db';
import { currentMonthKey } from '@/utils/format';
import type { Transaction, Category } from '@/types/entities.types';

export interface MonthlyPoint {
  month: string;
  label: string;
  income: number;
  expense: number;
  net: number;
}

export interface DailyPoint {
  date: string;
  label: string;
  expense: number;
}

export interface WeeklyPoint {
  weekStart: string;
  label: string;
  expense: number;
}

export interface CategorySlice {
  categoryId: string;
  name: string;
  color: string;
  amount: number;
}

export interface AnalyticsData {
  monthly: MonthlyPoint[];
  daily: DailyPoint[];
  weekly: WeeklyPoint[];
  savingsTrend: { month: string; label: string; cumulative: number }[];
  categoryBreakdown: CategorySlice[];
  topCategories: CategorySlice[];
  largestTransactions: Transaction[];
}

function buildMonthlySeries(transactions: Transaction[], monthsBack: number): MonthlyPoint[] {
  const points: MonthlyPoint[] = [];
  for (let i = monthsBack - 1; i >= 0; i--) {
    const monthDate = subMonths(new Date(), i);
    const monthKey = format(monthDate, 'yyyy-MM');
    const monthTx = transactions.filter((t) => t.date.startsWith(monthKey));
    const income = monthTx.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = monthTx.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    points.push({ month: monthKey, label: format(monthDate, 'MMM'), income, expense, net: income - expense });
  }
  return points;
}

function buildDailySeries(transactions: Transaction[], daysBack: number): DailyPoint[] {
  const points: DailyPoint[] = [];
  for (let i = daysBack - 1; i >= 0; i--) {
    const day = subDays(new Date(), i);
    const dayKey = format(day, 'yyyy-MM-dd');
    const expense = transactions
      .filter((t) => t.type === 'expense' && t.date.startsWith(dayKey))
      .reduce((s, t) => s + t.amount, 0);
    points.push({ date: dayKey, label: format(day, 'd MMM'), expense });
  }
  return points;
}

function buildWeeklySeries(transactions: Transaction[], weeksBack: number): WeeklyPoint[] {
  const points: WeeklyPoint[] = [];
  for (let i = weeksBack - 1; i >= 0; i--) {
    const weekAnchor = subWeeks(new Date(), i);
    const weekStart = startOfWeek(weekAnchor, { weekStartsOn: 1 });
    const weekEnd = subDays(startOfWeek(weekAnchor, { weekStartsOn: 1 }), -6);
    const expense = transactions
      .filter((t) => t.type === 'expense' && isWithinInterval(new Date(t.date), { start: weekStart, end: weekEnd }))
      .reduce((s, t) => s + t.amount, 0);
    points.push({ weekStart: format(weekStart, 'yyyy-MM-dd'), label: format(weekStart, 'd MMM'), expense });
  }
  return points;
}

function buildCategoryBreakdown(transactions: Transaction[], categories: Category[]): CategorySlice[] {
  const categoryById = new Map(categories.map((c) => [c.id, c]));
  const totals = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== 'expense') continue;
    totals.set(t.categoryId, (totals.get(t.categoryId) ?? 0) + t.amount);
  }
  return Array.from(totals.entries())
    .map(([categoryId, amount]) => {
      const category = categoryById.get(categoryId);
      return {
        categoryId,
        name: category?.name ?? 'Uncategorized',
        color: category?.color ?? '#9AA0A6',
        amount,
      };
    })
    .sort((a, b) => b.amount - a.amount);
}

export function useAnalytics(monthsBack = 6): { data: AnalyticsData | undefined; isLoading: boolean } {
  const data = useLiveQuery(async () => {
    const [allTransactions, categories] = await Promise.all([db.transactions.toArray(), db.categories.toArray()]);
    const transactions = allTransactions.filter((t) => !t.isDeleted);

    const monthly = buildMonthlySeries(transactions, monthsBack);
    const daily = buildDailySeries(transactions, 30);
    const weekly = buildWeeklySeries(transactions, 8);

    let cumulative = 0;
    const savingsTrend = monthly.map((m) => {
      cumulative += m.net;
      return { month: m.month, label: m.label, cumulative };
    });

    const thisMonthTx = transactions.filter((t) => t.date.startsWith(currentMonthKey()));
    const categoryBreakdown = buildCategoryBreakdown(thisMonthTx, categories);
    const topCategories = categoryBreakdown.slice(0, 5);

    const largestTransactions = [...transactions].sort((a, b) => b.amount - a.amount).slice(0, 5);

    return { monthly, daily, weekly, savingsTrend, categoryBreakdown, topCategories, largestTransactions };
  }, [monthsBack]);

  return { data, isLoading: data === undefined };
}

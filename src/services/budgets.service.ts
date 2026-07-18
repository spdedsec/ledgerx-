import { db } from '@/database/db';
import type { Budget } from '@/types/entities.types';
import { generateId, nowISO } from '@/utils/id';
import { transactionsService } from '@/services/transactions.service';

export interface CreateBudgetInput {
  categoryId: string | null;
  month: string; // 'YYYY-MM'
  amount: number;
}

export interface BudgetStatus {
  budget: Budget;
  spent: number;
  remaining: number;
  percentUsed: number;
  isOverspent: boolean;
}

export const budgetsService = {
  async getForMonth(month: string): Promise<Budget[]> {
    return db.budgets.where('month').equals(month).toArray();
  },

  async create(input: CreateBudgetInput): Promise<Budget> {
    const budget: Budget = {
      id: generateId(),
      categoryId: input.categoryId,
      month: input.month,
      amount: input.amount,
      createdAt: nowISO(),
    };
    await db.budgets.add(budget);
    return budget;
  },

  async update(id: string, changes: Partial<Pick<Budget, 'amount'>>): Promise<void> {
    await db.budgets.update(id, changes);
  },

  async remove(id: string): Promise<void> {
    await db.budgets.delete(id);
  },

  /** Computes spend against each budget for its month, scoped to category when set. */
  async getStatusForMonth(month: string): Promise<BudgetStatus[]> {
    const budgets = await this.getForMonth(month);
    const monthTransactions = await transactionsService.query({
      dateFrom: `${month}-01`,
      dateTo: `${month}-31`,
      type: 'expense',
    });

    return budgets.map((budget) => {
      const relevant = budget.categoryId
        ? monthTransactions.filter((t) => t.categoryId === budget.categoryId)
        : monthTransactions;
      const spent = relevant.reduce((sum, t) => sum + t.amount, 0);
      const remaining = budget.amount - spent;
      const percentUsed = budget.amount > 0 ? (spent / budget.amount) * 100 : 0;
      return { budget, spent, remaining, percentUsed, isOverspent: spent > budget.amount };
    });
  },
};

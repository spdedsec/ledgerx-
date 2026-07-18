import { db } from '@/database/db';
import type { RecurringPayment, TransactionType, RecurringFrequency } from '@/types/entities.types';
import { generateId, nowISO } from '@/utils/id';
import { advanceByFrequency } from '@/utils/recurring-dates';
import { transactionsService } from '@/services/transactions.service';

export interface CreateRecurringInput {
  title: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  accountId: string;
  frequency: RecurringFrequency;
  startDate: string;
  reminderEnabled?: boolean;
  notes?: string;
}

export const recurringService = {
  async getAll(): Promise<RecurringPayment[]> {
    return db.recurringPayments.orderBy('nextDueDate').toArray();
  },

  async getActive(): Promise<RecurringPayment[]> {
    const all = await this.getAll();
    return all.filter((r) => r.isActive);
  },

  /** Recurring items due on or before the given date (defaults to today). */
  async getDue(asOf: string = nowISO().slice(0, 10)): Promise<RecurringPayment[]> {
    const active = await this.getActive();
    return active.filter((r) => r.nextDueDate.slice(0, 10) <= asOf);
  },

  async create(input: CreateRecurringInput): Promise<RecurringPayment> {
    const recurring: RecurringPayment = {
      id: generateId(),
      title: input.title,
      amount: input.amount,
      type: input.type,
      categoryId: input.categoryId,
      accountId: input.accountId,
      frequency: input.frequency,
      startDate: input.startDate,
      nextDueDate: input.startDate,
      reminderEnabled: input.reminderEnabled ?? true,
      isActive: true,
      notes: input.notes ?? '',
      createdAt: nowISO(),
    };
    await db.recurringPayments.add(recurring);
    return recurring;
  },

  async update(id: string, changes: Partial<Omit<RecurringPayment, 'id' | 'createdAt'>>): Promise<void> {
    await db.recurringPayments.update(id, changes);
  },

  async setActive(id: string, isActive: boolean): Promise<void> {
    await db.recurringPayments.update(id, { isActive });
  },

  async remove(id: string): Promise<void> {
    await db.recurringPayments.delete(id);
  },

  /** Creates the actual transaction for a due recurring item and advances its next due date. */
  async processOccurrence(id: string): Promise<void> {
    const recurring = await db.recurringPayments.get(id);
    if (!recurring) return;

    await transactionsService.create({
      title: recurring.title,
      amount: recurring.amount,
      type: recurring.type,
      date: recurring.nextDueDate,
      categoryId: recurring.categoryId,
      accountId: recurring.accountId,
      paymentMethod: 'other',
      notes: recurring.notes,
    });

    const next = advanceByFrequency(new Date(recurring.nextDueDate), recurring.frequency);
    await db.recurringPayments.update(id, { nextDueDate: next.toISOString().slice(0, 10) });
  },
};

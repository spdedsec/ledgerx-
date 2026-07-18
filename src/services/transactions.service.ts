import { db } from '@/database/db';
import type { Transaction, TransactionType, PaymentMethod } from '@/types/entities.types';
import { generateId, nowISO } from '@/utils/id';
import { accountsService } from '@/services/accounts.service';

export interface CreateTransactionInput {
  title: string;
  amount: number;
  type: TransactionType;
  date: string;
  categoryId: string;
  accountId: string;
  paymentMethod: PaymentMethod;
  notes?: string;
}

export type UpdateTransactionInput = Partial<CreateTransactionInput>;

export interface TransactionFilters {
  search?: string;
  categoryId?: string;
  accountId?: string;
  type?: TransactionType;
  paymentMethod?: PaymentMethod;
  dateFrom?: string;
  dateTo?: string;
  amountMin?: number;
  amountMax?: number;
}

function signedDelta(amount: number, type: TransactionType): number {
  return type === 'income' ? amount : -amount;
}

export const transactionsService = {
  async getAll(): Promise<Transaction[]> {
    const all = await db.transactions.orderBy('date').reverse().toArray();
    return all.filter((t) => !t.isDeleted);
  },

  async getById(id: string): Promise<Transaction | undefined> {
    return db.transactions.get(id);
  },

  async query(filters: TransactionFilters): Promise<Transaction[]> {
    let results = await this.getAll();

    if (filters.search) {
      const q = filters.search.toLowerCase();
      results = results.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.notes.toLowerCase().includes(q) ||
          String(t.amount).includes(q),
      );
    }
    if (filters.categoryId) results = results.filter((t) => t.categoryId === filters.categoryId);
    if (filters.accountId) results = results.filter((t) => t.accountId === filters.accountId);
    if (filters.type) results = results.filter((t) => t.type === filters.type);
    if (filters.paymentMethod) results = results.filter((t) => t.paymentMethod === filters.paymentMethod);
    if (filters.dateFrom) results = results.filter((t) => t.date >= filters.dateFrom!);
    if (filters.dateTo) results = results.filter((t) => t.date <= filters.dateTo!);
    if (filters.amountMin !== undefined) results = results.filter((t) => t.amount >= filters.amountMin!);
    if (filters.amountMax !== undefined) results = results.filter((t) => t.amount <= filters.amountMax!);

    return results;
  },

  async create(input: CreateTransactionInput): Promise<Transaction> {
    const transaction: Transaction = {
      id: generateId(),
      title: input.title,
      amount: input.amount,
      type: input.type,
      date: input.date,
      categoryId: input.categoryId,
      accountId: input.accountId,
      paymentMethod: input.paymentMethod,
      notes: input.notes ?? '',
      isDeleted: false,
      deletedAt: null,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    };
    await db.transactions.add(transaction);
    await accountsService.adjustBalance(transaction.accountId, signedDelta(transaction.amount, transaction.type));
    return transaction;
  },

  async update(id: string, changes: UpdateTransactionInput): Promise<void> {
    const existing = await db.transactions.get(id);
    if (!existing) return;

    // Reverse the old effect on its account, then apply the new one — handles
    // amount/type/account changes uniformly without special-casing each field.
    await accountsService.adjustBalance(existing.accountId, -signedDelta(existing.amount, existing.type));

    const updated: Transaction = { ...existing, ...changes, updatedAt: nowISO() };
    await db.transactions.put(updated);

    await accountsService.adjustBalance(updated.accountId, signedDelta(updated.amount, updated.type));
  },

  /** Soft delete — reverses the balance effect but keeps the row for undo. */
  async softDelete(id: string): Promise<void> {
    const existing = await db.transactions.get(id);
    if (!existing || existing.isDeleted) return;
    await accountsService.adjustBalance(existing.accountId, -signedDelta(existing.amount, existing.type));
    await db.transactions.update(id, { isDeleted: true, deletedAt: nowISO() });
  },

  /** Undo a soft delete — reapplies the balance effect. */
  async restore(id: string): Promise<void> {
    const existing = await db.transactions.get(id);
    if (!existing || !existing.isDeleted) return;
    await db.transactions.update(id, { isDeleted: false, deletedAt: null });
    await accountsService.adjustBalance(existing.accountId, signedDelta(existing.amount, existing.type));
  },

  /** Permanently removes a soft-deleted row. Call once an undo window has elapsed. */
  async purge(id: string): Promise<void> {
    await db.transactions.delete(id);
  },

  async duplicate(id: string): Promise<Transaction | undefined> {
    const existing = await db.transactions.get(id);
    if (!existing) return undefined;
    return this.create({
      title: existing.title,
      amount: existing.amount,
      type: existing.type,
      date: existing.date,
      categoryId: existing.categoryId,
      accountId: existing.accountId,
      paymentMethod: existing.paymentMethod,
      notes: existing.notes,
    });
  },
};

import { db } from '@/database/db';
import type { Account, AccountType } from '@/types/entities.types';
import { generateId, nowISO } from '@/utils/id';

export interface CreateAccountInput {
  name: string;
  type: AccountType;
  icon: string;
  color: string;
  openingBalance?: number;
}

export const accountsService = {
  async getAll(): Promise<Account[]> {
    return db.accounts.orderBy('name').toArray();
  },

  async getActive(): Promise<Account[]> {
    const all = await db.accounts.orderBy('name').toArray();
    return all.filter((a) => !a.isArchived);
  },

  async getById(id: string): Promise<Account | undefined> {
    return db.accounts.get(id);
  },

  async create(input: CreateAccountInput): Promise<Account> {
    const account: Account = {
      id: generateId(),
      name: input.name,
      type: input.type,
      balance: input.openingBalance ?? 0,
      icon: input.icon,
      color: input.color,
      isArchived: false,
      createdAt: nowISO(),
    };
    await db.accounts.add(account);
    return account;
  },

  async update(id: string, changes: Partial<Omit<Account, 'id' | 'createdAt'>>): Promise<void> {
    await db.accounts.update(id, changes);
  },

  async archive(id: string): Promise<void> {
    await db.accounts.update(id, { isArchived: true });
  },

  async remove(id: string): Promise<void> {
    await db.accounts.delete(id);
  },

  /** Applies a signed delta to an account's stored balance. Used internally by transactionsService. */
  async adjustBalance(id: string, delta: number): Promise<void> {
    const account = await db.accounts.get(id);
    if (!account) return;
    await db.accounts.update(id, { balance: account.balance + delta });
  },
};

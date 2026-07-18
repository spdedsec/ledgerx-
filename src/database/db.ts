import Dexie, { type EntityTable } from 'dexie';
import type { Account, Category, Transaction, Budget, RecurringPayment } from '@/types/entities.types';
import { buildDefaultAccounts, buildDefaultCategories } from '@/constants/seed-data.constants';

export class LedgerDatabase extends Dexie {
  accounts!: EntityTable<Account, 'id'>;
  categories!: EntityTable<Category, 'id'>;
  transactions!: EntityTable<Transaction, 'id'>;
  budgets!: EntityTable<Budget, 'id'>;
  recurringPayments!: EntityTable<RecurringPayment, 'id'>;

  constructor() {
    super('ledger-db');

    this.version(1).stores({
      accounts: 'id, name, type, isArchived',
      categories: 'id, name, type, order',
      transactions: 'id, date, categoryId, accountId, type, isDeleted, [isDeleted+date]',
      budgets: 'id, categoryId, month, [categoryId+month]',
      recurringPayments: 'id, nextDueDate, isActive, frequency',
    });

    this.on('populate', () => this.seed());
  }

  private async seed() {
    await this.categories.bulkAdd(buildDefaultCategories());
    await this.accounts.bulkAdd(buildDefaultAccounts());
  }
}

export const db = new LedgerDatabase();

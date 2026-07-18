import { db } from '@/database/db';
import { buildDefaultAccounts, buildDefaultCategories } from '@/constants/seed-data.constants';
import type { Account, Category, Transaction, Budget, RecurringPayment } from '@/types/entities.types';

interface LedgerBackup {
  version: 1;
  exportedAt: string;
  accounts: Account[];
  categories: Category[];
  transactions: Transaction[];
  budgets: Budget[];
  recurringPayments: RecurringPayment[];
}

function downloadBlob(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function csvEscape(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export const backupService = {
  async exportJSON(): Promise<void> {
    const [accounts, categories, transactions, budgets, recurringPayments] = await Promise.all([
      db.accounts.toArray(),
      db.categories.toArray(),
      db.transactions.toArray(),
      db.budgets.toArray(),
      db.recurringPayments.toArray(),
    ]);

    const backup: LedgerBackup = {
      version: 1,
      exportedAt: new Date().toISOString(),
      accounts,
      categories,
      transactions,
      budgets,
      recurringPayments,
    };

    downloadBlob(JSON.stringify(backup, null, 2), `ledger-backup-${Date.now()}.json`, 'application/json');
  },

  async exportCSV(): Promise<void> {
    const [transactions, categories, accounts] = await Promise.all([
      db.transactions.toArray(),
      db.categories.toArray(),
      db.accounts.toArray(),
    ]);
    const categoryById = new Map(categories.map((c) => [c.id, c]));
    const accountById = new Map(accounts.map((a) => [a.id, a]));

    const header = ['Title', 'Amount', 'Type', 'Date', 'Category', 'Account', 'Payment Method', 'Notes'];
    const rows = transactions
      .filter((t) => !t.isDeleted)
      .map((t) =>
        [
          csvEscape(t.title),
          csvEscape(t.amount),
          csvEscape(t.type),
          csvEscape(t.date),
          csvEscape(categoryById.get(t.categoryId)?.name ?? 'Uncategorized'),
          csvEscape(accountById.get(t.accountId)?.name ?? ''),
          csvEscape(t.paymentMethod),
          csvEscape(t.notes),
        ].join(','),
      );

    const csv = [header.join(','), ...rows].join('\n');
    downloadBlob(csv, `ledger-transactions-${Date.now()}.csv`, 'text/csv');
  },

  /** Replaces all data with the contents of a previously exported JSON backup. */
  async importJSON(file: File): Promise<void> {
    const text = await file.text();
    const parsed = JSON.parse(text) as Partial<LedgerBackup>;

    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid backup file.');
    }

    await db.transaction(
      'rw',
      [db.accounts, db.categories, db.transactions, db.budgets, db.recurringPayments],
      async () => {
        await Promise.all([
          db.accounts.clear(),
          db.categories.clear(),
          db.transactions.clear(),
          db.budgets.clear(),
          db.recurringPayments.clear(),
        ]);
        await db.accounts.bulkAdd(parsed.accounts ?? []);
        await db.categories.bulkAdd(parsed.categories ?? []);
        await db.transactions.bulkAdd(parsed.transactions ?? []);
        await db.budgets.bulkAdd(parsed.budgets ?? []);
        await db.recurringPayments.bulkAdd(parsed.recurringPayments ?? []);
      },
    );
  },

  /** Wipes every table and reseeds default categories/accounts, mirroring first-run state. */
  async wipeAllData(): Promise<void> {
    await db.transaction(
      'rw',
      [db.accounts, db.categories, db.transactions, db.budgets, db.recurringPayments],
      async () => {
        await Promise.all([
          db.accounts.clear(),
          db.categories.clear(),
          db.transactions.clear(),
          db.budgets.clear(),
          db.recurringPayments.clear(),
        ]);
        await db.categories.bulkAdd(buildDefaultCategories());
        await db.accounts.bulkAdd(buildDefaultAccounts());
      },
    );
  },
};

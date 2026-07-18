export type TransactionType = 'income' | 'expense';

export type AccountType = 'cash' | 'savings' | 'current' | 'credit_card' | 'wallet' | 'upi' | 'other';

export type PaymentMethod = 'cash' | 'card' | 'upi' | 'netbanking' | 'wallet' | 'other';

export type RecurringFrequency = 'weekly' | 'monthly' | 'quarterly' | 'yearly';

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  balance: number;
  icon: string;
  color: string;
  isArchived: boolean;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType | 'both';
  icon: string;
  color: string;
  isDefault: boolean;
  order: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  date: string; // ISO date string
  categoryId: string;
  accountId: string;
  paymentMethod: PaymentMethod;
  notes: string;
  isDeleted: boolean;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Budget {
  id: string;
  categoryId: string | null; // null = overall monthly budget
  month: string; // 'YYYY-MM'
  amount: number;
  createdAt: string;
}

export interface RecurringPayment {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  accountId: string;
  frequency: RecurringFrequency;
  startDate: string;
  nextDueDate: string;
  reminderEnabled: boolean;
  isActive: boolean;
  notes: string;
  createdAt: string;
}

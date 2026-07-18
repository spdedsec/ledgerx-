import type { Category, Account } from '@/types/entities.types';
import { generateId, nowISO } from '@/utils/id';

interface DefaultCategorySeed {
  name: string;
  type: Category['type'];
  icon: string;
  color: string;
}

// icon values are Lucide icon names, resolved by the icon-picker/renderer, not imported here
// to keep this a plain data module with no React/UI dependency.
const DEFAULT_CATEGORY_SEEDS: DefaultCategorySeed[] = [
  { name: 'Food', type: 'expense', icon: 'UtensilsCrossed', color: '#FF6B6B' },
  { name: 'Travel', type: 'expense', icon: 'Plane', color: '#4ECDC4' },
  { name: 'Shopping', type: 'expense', icon: 'ShoppingBag', color: '#FFB454' },
  { name: 'Health', type: 'expense', icon: 'HeartPulse', color: '#FF8FA3' },
  { name: 'Rent', type: 'expense', icon: 'Home', color: '#8B7CFA' },
  { name: 'Salary', type: 'income', icon: 'Banknote', color: '#4ADE80' },
  { name: 'Bills', type: 'expense', icon: 'Receipt', color: '#F5A623' },
  { name: 'Entertainment', type: 'expense', icon: 'Clapperboard', color: '#B084F5' },
  { name: 'Education', type: 'expense', icon: 'GraduationCap', color: '#5B9CFF' },
  { name: 'Investment', type: 'both', icon: 'TrendingUp', color: '#2FA79C' },
  { name: 'Fuel', type: 'expense', icon: 'Fuel', color: '#E8990C' },
  { name: 'Subscriptions', type: 'expense', icon: 'RefreshCcw', color: '#9B8CFF' },
  { name: 'Others', type: 'both', icon: 'MoreHorizontal', color: '#9AA0A6' },
];

interface DefaultAccountSeed {
  name: string;
  type: Account['type'];
  icon: string;
  color: string;
}

const DEFAULT_ACCOUNT_SEEDS: DefaultAccountSeed[] = [
  { name: 'Cash', type: 'cash', icon: 'Wallet', color: '#4ADE80' },
  { name: 'Savings Account', type: 'savings', icon: 'PiggyBank', color: '#5B9CFF' },
  { name: 'Current Account', type: 'current', icon: 'Landmark', color: '#8B7CFA' },
  { name: 'Credit Card', type: 'credit_card', icon: 'CreditCard', color: '#FF6B6B' },
  { name: 'UPI', type: 'upi', icon: 'Smartphone', color: '#4ECDC4' },
];

export function buildDefaultCategories(): Category[] {
  return DEFAULT_CATEGORY_SEEDS.map((seed, index) => ({
    id: generateId(),
    name: seed.name,
    type: seed.type,
    icon: seed.icon,
    color: seed.color,
    isDefault: true,
    order: index,
    createdAt: nowISO(),
  }));
}

export function buildDefaultAccounts(): Account[] {
  return DEFAULT_ACCOUNT_SEEDS.map((seed) => ({
    id: generateId(),
    name: seed.name,
    type: seed.type,
    balance: 0,
    icon: seed.icon,
    color: seed.color,
    isArchived: false,
    createdAt: nowISO(),
  }));
}

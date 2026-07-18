import type { ComponentType } from 'react';
import {
  LayoutDashboard,
  ArrowLeftRight,
  Tags,
  Wallet,
  BarChart3,
  Repeat,
  Settings,
  type LucideProps,
} from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
  icon: ComponentType<LucideProps>;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Transactions', path: '/transactions', icon: ArrowLeftRight },
  { label: 'Categories', path: '/categories', icon: Tags },
  { label: 'Budgets', path: '/budgets', icon: Wallet },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Recurring', path: '/recurring', icon: Repeat },
  { label: 'Settings', path: '/settings', icon: Settings },
];

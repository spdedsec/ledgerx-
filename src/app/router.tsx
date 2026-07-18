import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';

// Route-level code splitting: each page ships in its own chunk, loaded on
// first navigation and cached by the browser thereafter (AppShell wraps the
// outlet in <Suspense>, so this needs no per-route fallback wiring).
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const TransactionsPage = lazy(() => import('@/features/transactions/pages/TransactionsPage').then((m) => ({ default: m.TransactionsPage })));
const CategoriesPage = lazy(() => import('@/features/categories/pages/CategoriesPage').then((m) => ({ default: m.CategoriesPage })));
const BudgetsPage = lazy(() => import('@/features/budgets/pages/BudgetsPage').then((m) => ({ default: m.BudgetsPage })));
const AnalyticsPage = lazy(() => import('@/features/analytics/pages/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })));
const RecurringPage = lazy(() => import('@/features/recurring/pages/RecurringPage').then((m) => ({ default: m.RecurringPage })));
const SettingsPage = lazy(() => import('@/features/settings/pages/SettingsPage').then((m) => ({ default: m.SettingsPage })));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'transactions', element: <TransactionsPage /> },
      { path: 'categories', element: <CategoriesPage /> },
      { path: 'budgets', element: <BudgetsPage /> },
      { path: 'analytics', element: <AnalyticsPage /> },
      { path: 'recurring', element: <RecurringPage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
]);

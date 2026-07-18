# Ledger

Know where every rupee goes. Offline-first personal finance tracker — no backend, no auth, all data in IndexedDB.

## Setup

```bash
npm install
npm run dev
```

## Milestone 1 (this delivery) — Scaffold & Shell

- Vite + React + TS strict config, path alias `@/*`
- Custom MD3-inspired MUI v7 theme (dark-mode-first, light fully supported), tokens in `src/constants/theme.constants.ts`
- Theme preference store (`system` / `light` / `dark`) with system-detection + persistence
- App shell: collapsible sidebar with animated active indicator, top bar, routed outlet
- Router with placeholder pages for all 7 sections
- ESLint (strict, no `any`) + Prettier

## Milestone 2 (this delivery) — Database & Services

- Dexie schema (`src/database/db.ts`): `accounts`, `categories`, `transactions`, `budgets`, `recurringPayments`, seeded on first run with default categories/accounts from the spec
- Entity types in `src/types/entities.types.ts`
- Services layer (`src/services/*.service.ts`) — all business logic, no UI dependency:
  - `accountsService` — CRUD, archive, balance adjustment
  - `categoriesService` — CRUD, guards deletion of categories still in use
  - `transactionsService` — create/update/soft-delete/restore/purge/duplicate, keeps account balances in sync, filtered `query()` (search, category, account, type, payment method, date range, amount range)
  - `budgetsService` — CRUD + spend computation per category/overall for a given month
  - `recurringService` — CRUD + due detection + `processOccurrence` (creates the transaction, advances next due date)

Transactions carry the balance math: creating/editing/deleting a transaction reverses/reapplies its signed effect on the linked account rather than leaving the UI to reconcile it.

## Milestone 3 (this delivery) — Reactive Data Layer

`useLiveQuery` is a hook, so it can't live inside a plain Zustand store — the split is: live reads via hooks, transient (non-persisted) UI state via Zustand, mutations via the services directly.

- `src/hooks/` — `useAccounts` / `useActiveAccounts`, `useCategories` / `useCategoriesByType`, `useTransactions(filters)` / `useRecentTransactions`, `useBudgetStatus(month)`, `useRecurringPayments` / `useDueRecurringPayments` — all reactive, re-run automatically when the underlying Dexie tables change
- `src/store/transaction-ui.store.ts` — active transaction filters, and an undo-delete flow: soft-deletes immediately, arms a 5s timer to permanently purge, `undoDelete()` cancels the timer and restores

## Milestone 4 (this delivery) — Dashboard

- `src/utils/format.ts` — INR currency formatting, date formatting, current-month key
- `src/utils/validation/transaction.schema.ts` — shared Zod schema for transaction input (reused by the upcoming full Add/Edit modal)
- `src/hooks/useDashboardStats.ts` — live balance, this-month income/expenses, net cash flow, lifetime savings
- `src/components/common/AnimatedNumber.tsx` — Framer Motion spring count-up for stat values
- `src/features/dashboard/components/`:
  - `StatCard` / `StatsGrid` — the five dashboard stats, skeleton while loading, staggered entrance
  - `RecentTransactionsCard` — last 6 transactions, live-updating
  - `QuickAddCard` — RHF + Zod validated quick-add form (title, amount, type, category, account)
  - `MonthlyBudgetStatusCard` — overall budget progress bar for the current month, empty state if none set
  - `UpcomingBillsCard` — next active recurring payments
- `DashboardPage` composes all of the above

## Milestone 5 (this delivery) — Transactions Page + Add/Edit Modal

Folded together since the context menu's "Edit" needed a real form — building it once, shared between Add and Edit, avoided throwing the quick-add pattern away.

- `TransactionFormDialog` — shared Add/Edit modal, full field set (title, amount, type, date, category, account, payment method, notes), RHF + Zod, keyboard-friendly, pre-fills for edit
- `TransactionSearchBar` — instant search over title/notes/amount, bound to `transaction-ui.store`
- `TransactionFilterPanel` — popover: type, category, account, payment method, date range, amount range, active-filter badge, clear-all
- `TransactionSortSelect` — newest/oldest/amount asc/desc (client-side, since Dexie's already returned the filtered set)
- `VirtualizedTransactionList` / `TransactionRow` — `react-window` `FixedSizeList` for smooth scrolling at scale; right-click or the row's `⋮` opens a context menu (Edit, Duplicate, Delete)
- `UndoDeleteSnackbar` — wired to the existing 5s undo window in `transaction-ui.store`
- `TransactionsPage` composes all of the above with an "Add Transaction" primary action

## Milestone 6 (this delivery) — Categories CRUD UI

- `src/constants/icon-options.constants.ts` — curated Lucide icon set + `resolveIcon(name)` resolver
- `src/constants/theme.constants.ts` — added `CATEGORY_COLOR_PRESETS`
- `src/utils/validation/category.schema.ts` — Zod schema for the category form
- `IconPicker` / `ColorPicker` — scrollable icon grid and preset-swatches + custom hex input
- `CategoryFormDialog` — shared Add/Edit modal (name, type toggle, icon, color)
- `CategoryCard` — icon swatch, name, type chip, hover-revealed edit/delete
- `CategoriesPage` — categories grouped into Expense / Income / Both sections; delete goes through a confirm dialog, and attempting to delete a category still referenced by transactions surfaces the existing service-layer guard as a warning snackbar instead of silently failing

## Milestone 7 (this delivery) — Budgets UI

- `src/utils/month.ts` — month-key shifting, label formatting, preceding-months list (budget history is just navigating this)
- `src/utils/validation/budget.schema.ts` — Zod schema (`categoryId`, `month`, `amount`)
- `src/hooks/useBudgetHistory.ts` — spend vs. budget for the last 6 months, live-reactive
- `MonthSelector` — prev/next month navigation
- `BudgetProgressCard` — progress bar, remaining/overspent amount, overspend styling + chip
- `BudgetFormDialog` — shared Add/Edit (Overall or per-category; already-budgeted categories disabled in the picker)
- `BudgetHistoryTable` — last 6 months' spend vs. budget at a glance
- `BudgetsPage` composes all of the above: Overall budget section, per-category grid, history table, delete confirmation

## Milestone 8 (this delivery) — Analytics Dashboards

Consolidated the spec's 10 analytics items into 8 non-redundant visualizations (e.g. Monthly Spending + Income vs Expense share one grouped bar chart; Daily Spending + Recent Spending Pattern share one 30-day area chart).

- `src/hooks/useAnalytics.ts` — single live-reactive hook computing all series: monthly (6mo), daily (30d), weekly (8wk), cumulative savings, category breakdown, top categories, largest transactions
- `ChartCard` — shared themed wrapper (title, height, staggered entrance) used by every chart
- `IncomeExpenseChart` — grouped bar, income vs expense per month
- `CategoryBreakdownChart` — donut, this month's expenses by category (top 6 + "Others")
- `DailySpendingChart` — 30-day gradient area chart
- `WeeklySpendingChart` — 8-week bar chart
- `SavingsTrendChart` — cumulative savings line
- `CashFlowChart` — net per month, bars colored green/red by sign
- `TopCategoriesCard` / `LargestTransactionsCard` — ranked lists (progress bars / transaction rows) rather than forcing everything into a chart
- `AnalyticsPage` composes all of the above in a responsive 2-column grid with skeleton loading

## Milestone 9 (this delivery) — Recurring Payments UI

- `src/utils/validation/recurring.schema.ts` — Zod schema (title, amount, type, category, account, frequency, date, reminder, notes)
- `RecurringFormDialog` — shared Add/Edit; date field labeled "Start Date" when adding, "Next Due Date" when editing
- `RecurringRow` — frequency chip, "Due" chip when applicable, active/paused switch, one-tap "mark as paid" (calls `processOccurrence`, which creates the transaction and advances the due date), edit/delete
- `DueRemindersBanner` — surfaces everything due now (with reminders enabled) at the top of the page with quick mark-paid buttons
- `RecurringPage` composes all of the above

## Milestone 10 (this delivery) — Settings

- `src/store/settings.store.ts` — currency (7 options) and date format preference, persisted
- `src/utils/format.ts` — `formatCurrency`/`formatDate` now read live from the settings store instead of being hardcoded to INR; safe to call from anywhere (not a hook), reflects the latest value on every call
- `src/services/backup.service.ts` — `exportJSON`, `exportCSV` (transactions), `importJSON` (replaces all data inside one Dexie transaction), `wipeAllData` (clears everything, reseeds default categories/accounts — same state as first run)
- `AppearanceSection` — theme toggle, reuses the existing `theme.store`
- `LocaleSection` — currency + date format selects
- `BackupSection` — export JSON/CSV, import JSON via hidden file input, success/error snackbar
- `DangerZoneSection` — delete all data gated behind typing `DELETE` to confirm
- `AboutSection` — app identity, version, offline-first disclosure
- `SettingsPage` composes all five sections

One honest limitation: currency/date-format changes take effect on next re-render of a given component (which happens naturally whenever its underlying data changes) rather than forcing an instant app-wide re-render, since `formatCurrency`/`formatDate` are plain functions, not hooks. Worth revisiting if it's noticeable in practice.

## Milestone 11 (this delivery) — Shortcuts, Loading/Empty/Error States, Performance

- **Keyboard shortcuts** (`useKeyboardShortcuts`, mounted once in `AppShell`, ignores typing in inputs):
  - `n` — open Add Transaction from anywhere (new global dialog, driven by `ui.store`)
  - `/` — jump to Transactions
  - `g` then `d/t/c/b/a/r/s` — go to Dashboard/Transactions/Categories/Budgets/Analytics/Recurring/Settings
  - `?` — shortcuts reference (`ShortcutsHelpDialog`), also reachable from the sidebar footer
- **Loading states** — Transactions, Categories, Budgets, and Recurring pages now show skeletons on first load instead of a blank flash (Dashboard/Analytics already had them from earlier milestones)
- **Empty states** — added a real "no categories yet" state with a CTA; Transactions/Recurring/Budgets/Dashboard/Analytics empty states already existed
- **Error states** — `ErrorBoundary` (class component) wraps the routed outlet in `AppShell`; a page-level crash shows a recoverable message instead of a blank screen, with a "Try Again" reset
- **Performance**:
  - Route-level code splitting — every page is now `React.lazy`-loaded (own chunk, fetched on first visit), wrapped in `<Suspense>` with a skeleton fallback in `AppShell`
  - `TransactionRow` wrapped in `React.memo` — the virtualized list's most frequently re-rendered piece
  - Category/account lookup `Map`s memoized with `useMemo` everywhere they're rebuilt per render (transactions list, recent transactions, largest transactions, budgets, recurring) instead of reconstructing on every render

## Project Status: Feature-complete

All 11 milestones from the original spec are delivered: scaffold & theme, database & services, reactive data layer, dashboard, transactions + add/edit modal, categories CRUD, budgets, analytics, recurring payments, settings, and this polish pass.

Known, documented limitation (see Milestone 10): currency/date-format changes aren't instantly reactive app-wide since `formatCurrency`/`formatDate` are plain functions rather than hooks — worth a follow-up if it's noticeable in practice.

To run: `npm install && npm run dev`.

## Structure

```
src/
  app/          # entry, root App, router
  components/   # shared UI (layout, common)
  features/     # one folder per domain area
  store/        # zustand stores
  database/     # Dexie schema + queries
  services/     # business logic, orchestration
  types/        # shared TS types
  utils/        # pure helpers
  constants/    # design tokens, nav config
  styles/       # MUI theme
```

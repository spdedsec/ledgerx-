import { useLiveQuery } from 'dexie-react-hooks';
import { transactionsService, type TransactionFilters } from '@/services/transactions.service';

export function useTransactions(filters: TransactionFilters = {}) {
  const transactions = useLiveQuery(
    () => transactionsService.query(filters),
    [JSON.stringify(filters)],
  );
  return { transactions: transactions ?? [], isLoading: transactions === undefined };
}

export function useRecentTransactions(limit = 5) {
  const transactions = useLiveQuery(
    () => transactionsService.getAll().then((all) => all.slice(0, limit)),
    [limit],
  );
  return { transactions: transactions ?? [], isLoading: transactions === undefined };
}

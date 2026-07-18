import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/database/db';

export function useAccounts() {
  const accounts = useLiveQuery(() => db.accounts.orderBy('name').toArray(), []);
  return { accounts: accounts ?? [], isLoading: accounts === undefined };
}

export function useActiveAccounts() {
  const accounts = useLiveQuery(
    () => db.accounts.orderBy('name').toArray().then((all) => all.filter((a) => !a.isArchived)),
    [],
  );
  return { accounts: accounts ?? [], isLoading: accounts === undefined };
}

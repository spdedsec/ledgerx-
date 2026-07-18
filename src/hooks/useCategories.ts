import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/database/db';
import type { TransactionType } from '@/types/entities.types';

export function useCategories() {
  const categories = useLiveQuery(() => db.categories.orderBy('order').toArray(), []);
  return { categories: categories ?? [], isLoading: categories === undefined };
}

export function useCategoriesByType(type: TransactionType) {
  const categories = useLiveQuery(
    () =>
      db.categories
        .orderBy('order')
        .toArray()
        .then((all) => all.filter((c) => c.type === type || c.type === 'both')),
    [type],
  );
  return { categories: categories ?? [], isLoading: categories === undefined };
}

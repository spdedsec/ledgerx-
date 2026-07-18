import { create } from 'zustand';
import { transactionsService } from '@/services/transactions.service';
import type { TransactionFilters } from '@/services/transactions.service';

const UNDO_WINDOW_MS = 5000;

interface PendingDeletion {
  transactionId: string;
  title: string;
  timeoutId: ReturnType<typeof setTimeout>;
}

interface TransactionUIState {
  filters: TransactionFilters;
  setFilters: (filters: TransactionFilters) => void;
  clearFilters: () => void;

  pendingDeletion: PendingDeletion | null;
  /** Soft-deletes the transaction and arms a timer to permanently purge it if not undone. */
  deleteWithUndo: (transactionId: string, title: string) => Promise<void>;
  undoDelete: () => Promise<void>;
}

export const useTransactionUIStore = create<TransactionUIState>((set, get) => ({
  filters: {},
  setFilters: (filters) => set({ filters }),
  clearFilters: () => set({ filters: {} }),

  pendingDeletion: null,

  deleteWithUndo: async (transactionId, title) => {
    const existingPending = get().pendingDeletion;
    if (existingPending) {
      clearTimeout(existingPending.timeoutId);
      await transactionsService.purge(existingPending.transactionId);
    }

    await transactionsService.softDelete(transactionId);

    const timeoutId = setTimeout(async () => {
      await transactionsService.purge(transactionId);
      set({ pendingDeletion: null });
    }, UNDO_WINDOW_MS);

    set({ pendingDeletion: { transactionId, title, timeoutId } });
  },

  undoDelete: async () => {
    const pending = get().pendingDeletion;
    if (!pending) return;
    clearTimeout(pending.timeoutId);
    await transactionsService.restore(pending.transactionId);
    set({ pendingDeletion: null });
  },
}));

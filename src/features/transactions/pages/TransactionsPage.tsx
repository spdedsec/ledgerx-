import { useMemo, useState } from 'react';
import { Box, Stack, Typography, Button, Skeleton } from '@mui/material';
import { Plus } from 'lucide-react';
import { useTransactions } from '@/hooks';
import { useTransactionUIStore } from '@/store/transaction-ui.store';
import { transactionsService } from '@/services/transactions.service';
import type { Transaction } from '@/types/entities.types';
import { TransactionSearchBar } from '../components/TransactionSearchBar';
import { TransactionFilterPanel } from '../components/TransactionFilterPanel';
import { TransactionSortSelect, type TransactionSortOrder } from '../components/TransactionSortSelect';
import { VirtualizedTransactionList } from '../components/VirtualizedTransactionList';
import { TransactionFormDialog } from '../components/TransactionFormDialog';
import { UndoDeleteSnackbar } from '../components/UndoDeleteSnackbar';

function sortTransactions(transactions: Transaction[], order: TransactionSortOrder): Transaction[] {
  const sorted = [...transactions];
  switch (order) {
    case 'date_desc':
      return sorted.sort((a, b) => b.date.localeCompare(a.date));
    case 'date_asc':
      return sorted.sort((a, b) => a.date.localeCompare(b.date));
    case 'amount_desc':
      return sorted.sort((a, b) => b.amount - a.amount);
    case 'amount_asc':
      return sorted.sort((a, b) => a.amount - b.amount);
  }
}

export function TransactionsPage() {
  const filters = useTransactionUIStore((s) => s.filters);
  const deleteWithUndo = useTransactionUIStore((s) => s.deleteWithUndo);
  const { transactions, isLoading } = useTransactions(filters);

  const [sortOrder, setSortOrder] = useState<TransactionSortOrder>('date_desc');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  const sorted = useMemo(() => sortTransactions(transactions, sortOrder), [transactions, sortOrder]);

  const openAddDialog = () => {
    setEditingTransaction(null);
    setDialogOpen(true);
  };

  const openEditDialog = (t: Transaction) => {
    setEditingTransaction(t);
    setDialogOpen(true);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="h4" fontWeight={800}>
          Transactions
        </Typography>
        <Button variant="contained" startIcon={<Plus size={18} />} onClick={openAddDialog}>
          Add Transaction
        </Button>
      </Stack>

      <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
        <TransactionSearchBar />
        <TransactionFilterPanel />
        <TransactionSortSelect value={sortOrder} onChange={setSortOrder} />
      </Stack>

      {isLoading ? (
        <Stack spacing={1}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={66} sx={{ borderRadius: 3 }} />
          ))}
        </Stack>
      ) : (
        <VirtualizedTransactionList
          transactions={sorted}
          onEdit={openEditDialog}
          onDuplicate={(t) => transactionsService.duplicate(t.id)}
          onDelete={(t) => deleteWithUndo(t.id, t.title)}
        />
      )}

      <TransactionFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        editingTransaction={editingTransaction}
      />

      <UndoDeleteSnackbar />
    </Box>
  );
}

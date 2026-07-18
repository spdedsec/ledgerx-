import { useMemo } from 'react';
import { FixedSizeList } from 'react-window';
import { Box, Typography } from '@mui/material';
import { TransactionRow } from './TransactionRow';
import { useCategories, useAccounts } from '@/hooks';
import type { Transaction } from '@/types/entities.types';

const ROW_HEIGHT = 66;
const LIST_HEIGHT = 560;

interface VirtualizedTransactionListProps {
  transactions: Transaction[];
  onEdit: (t: Transaction) => void;
  onDuplicate: (t: Transaction) => void;
  onDelete: (t: Transaction) => void;
}

export function VirtualizedTransactionList({
  transactions,
  onEdit,
  onDuplicate,
  onDelete,
}: VirtualizedTransactionListProps) {
  const { categories } = useCategories();
  const { accounts } = useAccounts();
  const categoryById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);
  const accountById = useMemo(() => new Map(accounts.map((a) => [a.id, a])), [accounts]);

  if (transactions.length === 0) {
    return (
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          No transactions match your filters.
        </Typography>
      </Box>
    );
  }

  return (
    <FixedSizeList
      height={LIST_HEIGHT}
      itemCount={transactions.length}
      itemSize={ROW_HEIGHT}
      width="100%"
    >
      {({ index, style }) => {
        const t = transactions[index]!;
        return (
          <TransactionRow
            style={style}
            transaction={t}
            category={categoryById.get(t.categoryId)}
            account={accountById.get(t.accountId)}
            onEdit={onEdit}
            onDuplicate={onDuplicate}
            onDelete={onDelete}
          />
        );
      }}
    </FixedSizeList>
  );
}

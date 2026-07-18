import { useMemo } from 'react';
import { Card, Typography, Stack, Box } from '@mui/material';
import { useCategories, useAccounts } from '@/hooks';
import { formatSignedCurrency, formatDate } from '@/utils/format';
import type { Transaction } from '@/types/entities.types';

interface LargestTransactionsCardProps {
  transactions: Transaction[];
}

export function LargestTransactionsCard({ transactions }: LargestTransactionsCardProps) {
  const { categories } = useCategories();
  const { accounts } = useAccounts();
  const categoryById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);
  const accountById = useMemo(() => new Map(accounts.map((a) => [a.id, a])), [accounts]);

  return (
    <Card sx={{ p: 2.5 }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
        Largest Transactions
      </Typography>

      {transactions.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
          No transactions yet.
        </Typography>
      )}

      <Stack spacing={0.5}>
        {transactions.map((t) => {
          const category = categoryById.get(t.categoryId);
          const account = accountById.get(t.accountId);
          return (
            <Stack
              key={t.id}
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ py: 1, px: 1, borderRadius: 3, '&:hover': { bgcolor: 'action.hover' } }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '10px',
                  bgcolor: (category?.color ?? '#9AA0A6') + '1F',
                  flexShrink: 0,
                }}
              />
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography variant="body2" fontWeight={600} noWrap>
                  {t.title}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {category?.name ?? 'Uncategorized'} · {account?.name ?? ''} · {formatDate(t.date)}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                fontWeight={700}
                sx={{ color: t.type === 'income' ? 'success.main' : 'error.main', flexShrink: 0 }}
              >
                {formatSignedCurrency(t.amount, t.type)}
              </Typography>
            </Stack>
          );
        })}
      </Stack>
    </Card>
  );
}

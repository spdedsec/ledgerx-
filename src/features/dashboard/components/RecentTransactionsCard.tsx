import { useMemo } from 'react';
import { Card, Stack, Typography, Box, Skeleton, Button } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useRecentTransactions, useCategories, useAccounts } from '@/hooks';
import { formatSignedCurrency, formatDate } from '@/utils/format';

export function RecentTransactionsCard() {
  const { transactions, isLoading } = useRecentTransactions(6);
  const { categories } = useCategories();
  const { accounts } = useAccounts();
  const navigate = useNavigate();

  const categoryById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);
  const accountById = useMemo(() => new Map(accounts.map((a) => [a.id, a])), [accounts]);

  return (
    <Card sx={{ p: 2.5 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
        <Typography variant="h6" fontWeight={700}>
          Recent Transactions
        </Typography>
        <Button size="small" onClick={() => navigate('/transactions')}>
          View all
        </Button>
      </Stack>

      {isLoading && (
        <Stack spacing={1.5}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={52} sx={{ borderRadius: 3 }} />
          ))}
        </Stack>
      )}

      {!isLoading && transactions.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 3, textAlign: 'center' }}>
          No transactions yet. Add your first one to get started.
        </Typography>
      )}

      <Stack spacing={0.5}>
        <AnimatePresence initial={false}>
          {transactions.map((t, i) => {
            const category = categoryById.get(t.categoryId);
            const account = accountById.get(t.accountId);
            return (
              <Box
                key={t.id}
                component={motion.div}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, delay: i * 0.03 }}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  py: 1.25,
                  px: 1,
                  borderRadius: 3,
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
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
              </Box>
            );
          })}
        </AnimatePresence>
      </Stack>
    </Card>
  );
}

import { Card, Typography, Stack, Box, Chip } from '@mui/material';
import { useBudgetHistory } from '@/hooks';
import { precedingMonths, formatMonthLabel } from '@/utils/month';
import { formatCurrency } from '@/utils/format';

interface BudgetHistoryTableProps {
  currentMonth: string;
}

export function BudgetHistoryTable({ currentMonth }: BudgetHistoryTableProps) {
  const months = precedingMonths(currentMonth, 6);
  const { history } = useBudgetHistory(months);

  const withData = history.filter((h) => h.budgetAmount !== null || h.spent > 0);

  return (
    <Card sx={{ p: 2.5 }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
        Budget History
      </Typography>

      {withData.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
          No budget history for previous months yet.
        </Typography>
      )}

      <Stack spacing={0.5}>
        {withData.map((entry) => (
          <Stack
            key={entry.month}
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ py: 1, px: 1, borderRadius: 2, '&:hover': { bgcolor: 'action.hover' } }}
          >
            <Typography variant="body2" fontWeight={600}>
              {formatMonthLabel(entry.month)}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" color="text.secondary">
                {formatCurrency(entry.spent)}
                {entry.budgetAmount !== null && ` / ${formatCurrency(entry.budgetAmount)}`}
              </Typography>
              {entry.budgetAmount !== null && (
                <Chip
                  label={entry.isOverspent ? 'Over' : 'On track'}
                  size="small"
                  color={entry.isOverspent ? 'error' : 'success'}
                  sx={{ height: 20, fontSize: 11 }}
                />
              )}
            </Box>
          </Stack>
        ))}
      </Stack>
    </Card>
  );
}

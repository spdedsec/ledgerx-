import { Card, Stack, Typography, LinearProgress, Skeleton, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useBudgetStatus } from '@/hooks';
import { currentMonthKey, formatCurrency } from '@/utils/format';

export function MonthlyBudgetStatusCard() {
  const month = currentMonthKey();
  const { status, isLoading } = useBudgetStatus(month);
  const navigate = useNavigate();

  const overall = status.find((s) => s.budget.categoryId === null);

  return (
    <Card sx={{ p: 2.5 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
        <Typography variant="h6" fontWeight={700}>
          Monthly Budget
        </Typography>
        <Button size="small" onClick={() => navigate('/budgets')}>
          Manage
        </Button>
      </Stack>

      {isLoading && <Skeleton variant="rounded" height={64} sx={{ borderRadius: 3 }} />}

      {!isLoading && !overall && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
          No overall budget set for this month yet.
        </Typography>
      )}

      {!isLoading && overall && (
        <Stack spacing={1}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body2" color="text.secondary">
              {formatCurrency(overall.spent)} of {formatCurrency(overall.budget.amount)}
            </Typography>
            <Typography
              variant="body2"
              fontWeight={700}
              color={overall.isOverspent ? 'error.main' : 'text.primary'}
            >
              {Math.round(overall.percentUsed)}%
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={Math.min(overall.percentUsed, 100)}
            color={overall.isOverspent ? 'error' : 'primary'}
            sx={{ height: 8, borderRadius: 4 }}
          />
          <Typography variant="caption" color="text.secondary">
            {overall.isOverspent
              ? `Over budget by ${formatCurrency(Math.abs(overall.remaining))}`
              : `${formatCurrency(overall.remaining)} remaining`}
          </Typography>
        </Stack>
      )}
    </Card>
  );
}

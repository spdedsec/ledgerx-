import { Card, Stack, Typography, Chip, Skeleton } from '@mui/material';
import { useRecurringPayments } from '@/hooks';
import { formatCurrency, formatDate } from '@/utils/format';

export function UpcomingBillsCard() {
  const { items, isLoading } = useRecurringPayments();
  const upcoming = items.filter((r) => r.isActive).slice(0, 5);

  return (
    <Card sx={{ p: 2.5 }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
        Upcoming Bills
      </Typography>

      {isLoading && (
        <Stack spacing={1.5}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={48} sx={{ borderRadius: 3 }} />
          ))}
        </Stack>
      )}

      {!isLoading && upcoming.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
          No recurring payments set up yet.
        </Typography>
      )}

      <Stack spacing={1}>
        {upcoming.map((r) => (
          <Stack
            key={r.id}
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            sx={{ py: 1, px: 1, borderRadius: 3, '&:hover': { bgcolor: 'action.hover' } }}
          >
            <Stack>
              <Typography variant="body2" fontWeight={600}>
                {r.title}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Due {formatDate(r.nextDueDate)}
              </Typography>
            </Stack>
            <Stack alignItems="flex-end" spacing={0.5}>
              <Typography variant="body2" fontWeight={700}>
                {formatCurrency(r.amount)}
              </Typography>
              <Chip label={r.frequency} size="small" sx={{ height: 18, fontSize: 11 }} />
            </Stack>
          </Stack>
        ))}
      </Stack>
    </Card>
  );
}

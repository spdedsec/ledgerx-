import { Card, Stack, Typography, Button } from '@mui/material';
import { BellRing } from 'lucide-react';
import { useDueRecurringPayments } from '@/hooks';
import { recurringService } from '@/services/recurring.service';
import { formatCurrency } from '@/utils/format';

export function DueRemindersBanner() {
  const { items } = useDueRecurringPayments();
  const reminders = items.filter((r) => r.reminderEnabled);

  if (reminders.length === 0) return null;

  return (
    <Card
      sx={{
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.25,
        borderColor: 'warning.main',
        bgcolor: (t) => t.palette.warning.main + '0F',
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1}>
        <BellRing size={18} />
        <Typography variant="body2" fontWeight={600}>
          {reminders.length} payment{reminders.length > 1 ? 's' : ''} due now
        </Typography>
      </Stack>
      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
        {reminders.map((r) => (
          <Button
            key={r.id}
            size="small"
            variant="outlined"
            color="warning"
            onClick={() => recurringService.processOccurrence(r.id)}
          >
            {r.title} · {formatCurrency(r.amount)} — Mark paid
          </Button>
        ))}
      </Stack>
    </Card>
  );
}

import { Box, Stack, Typography, Chip, IconButton, Switch, Tooltip } from '@mui/material';
import { Pencil, Trash2, CheckCircle2 } from 'lucide-react';
import { recurringService } from '@/services/recurring.service';
import { formatCurrency, formatDate } from '@/utils/format';
import type { RecurringPayment, Category, Account } from '@/types/entities.types';

interface RecurringRowProps {
  recurring: RecurringPayment;
  category?: Category;
  account?: Account;
  isDue: boolean;
  onEdit: (r: RecurringPayment) => void;
  onDelete: (r: RecurringPayment) => void;
}

export function RecurringRow({ recurring, category, account, isDue, onEdit, onDelete }: RecurringRowProps) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1.5}
      sx={{
        py: 1.25,
        px: 1.5,
        borderRadius: 3,
        border: (t) => `1px solid ${t.palette.divider}`,
        opacity: recurring.isActive ? 1 : 0.55,
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: '10px',
          bgcolor: (category?.color ?? '#9AA0A6') + '1F',
          flexShrink: 0,
        }}
      />
      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" fontWeight={600} noWrap>
            {recurring.title}
          </Typography>
          <Chip label={recurring.frequency} size="small" sx={{ height: 18, fontSize: 11 }} />
          {isDue && <Chip label="Due" size="small" color="warning" sx={{ height: 18, fontSize: 11 }} />}
        </Stack>
        <Typography variant="caption" color="text.secondary" noWrap>
          {category?.name ?? 'Uncategorized'} · {account?.name ?? ''} · Next {formatDate(recurring.nextDueDate)}
        </Typography>
      </Box>

      <Typography
        variant="body2"
        fontWeight={700}
        sx={{ color: recurring.type === 'income' ? 'success.main' : 'error.main', flexShrink: 0 }}
      >
        {formatCurrency(recurring.amount)}
      </Typography>

      {isDue && (
        <Tooltip title="Mark as paid">
          <IconButton size="small" color="success" onClick={() => recurringService.processOccurrence(recurring.id)}>
            <CheckCircle2 size={17} />
          </IconButton>
        </Tooltip>
      )}

      <Tooltip title={recurring.isActive ? 'Active' : 'Paused'}>
        <Switch
          size="small"
          checked={recurring.isActive}
          onChange={(e) => recurringService.setActive(recurring.id, e.target.checked)}
        />
      </Tooltip>

      <IconButton size="small" onClick={() => onEdit(recurring)}>
        <Pencil size={15} />
      </IconButton>
      <IconButton size="small" onClick={() => onDelete(recurring)}>
        <Trash2 size={15} />
      </IconButton>
    </Stack>
  );
}

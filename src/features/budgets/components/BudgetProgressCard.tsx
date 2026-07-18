import { Box, Stack, Typography, LinearProgress, IconButton, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { Pencil, Trash2, AlertTriangle } from 'lucide-react';
import { resolveIcon } from '@/constants/icon-options.constants';
import { formatCurrency } from '@/utils/format';
import type { BudgetStatus } from '@/services/budgets.service';
import type { Category } from '@/types/entities.types';

interface BudgetProgressCardProps {
  status: BudgetStatus;
  category?: Category;
  onEdit: () => void;
  onDelete: () => void;
  index?: number;
}

export function BudgetProgressCard({ status, category, onEdit, onDelete, index = 0 }: BudgetProgressCardProps) {
  const { budget, spent, remaining, percentUsed, isOverspent } = status;
  const Icon = category ? resolveIcon(category.icon) : undefined;
  const label = category?.name ?? 'Overall';
  const color = category?.color ?? '#8B7CFA';

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.03 }}
      sx={{
        p: 2,
        borderRadius: 3,
        border: (t) => `1px solid ${isOverspent ? t.palette.error.main + '55' : t.palette.divider}`,
        bgcolor: isOverspent ? 'error.main' + '0A' : 'transparent',
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1.5 }}>
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: '10px',
            bgcolor: color + '1F',
            color,
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
          }}
        >
          {Icon ? <Icon size={16} /> : <AlertTriangle size={16} />}
        </Box>
        <Typography variant="body2" fontWeight={700} sx={{ flex: 1 }} noWrap>
          {label}
        </Typography>
        {isOverspent && <Chip label="Over budget" size="small" color="error" sx={{ height: 20, fontSize: 11 }} />}
        <IconButton size="small" onClick={onEdit}>
          <Pencil size={14} />
        </IconButton>
        <IconButton size="small" onClick={onDelete}>
          <Trash2 size={14} />
        </IconButton>
      </Stack>

      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.75 }}>
        <Typography variant="caption" color="text.secondary">
          {formatCurrency(spent)} of {formatCurrency(budget.amount)}
        </Typography>
        <Typography variant="caption" fontWeight={700} color={isOverspent ? 'error.main' : 'text.secondary'}>
          {Math.round(percentUsed)}%
        </Typography>
      </Stack>
      <LinearProgress
        variant="determinate"
        value={Math.min(percentUsed, 100)}
        color={isOverspent ? 'error' : 'primary'}
        sx={{ height: 8, borderRadius: 4 }}
      />
      <Typography variant="caption" color={isOverspent ? 'error.main' : 'text.secondary'} sx={{ mt: 0.75, display: 'block' }}>
        {isOverspent ? `${formatCurrency(Math.abs(remaining))} over budget` : `${formatCurrency(remaining)} remaining`}
      </Typography>
    </Box>
  );
}

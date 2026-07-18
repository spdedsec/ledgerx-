import { useState } from 'react';
import {
  Badge,
  Button,
  Popover,
  Stack,
  TextField,
  MenuItem,
  Typography,
  Divider,
} from '@mui/material';
import { SlidersHorizontal } from 'lucide-react';
import { useTransactionUIStore } from '@/store/transaction-ui.store';
import { useCategories, useAccounts } from '@/hooks';
import { PAYMENT_METHODS, PAYMENT_METHOD_LABELS } from '@/constants/payment-methods.constants';
import type { TransactionFilters } from '@/services/transactions.service';

function countActiveFilters(filters: TransactionFilters): number {
  return Object.entries(filters).filter(([key, v]) => key !== 'search' && v !== undefined && v !== '').length;
}

export function TransactionFilterPanel() {
  const filters = useTransactionUIStore((s) => s.filters);
  const setFilters = useTransactionUIStore((s) => s.setFilters);
  const clearFilters = useTransactionUIStore((s) => s.clearFilters);
  const { categories } = useCategories();
  const { accounts } = useAccounts();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const activeCount = countActiveFilters(filters);

  const update = (patch: Partial<typeof filters>) => setFilters({ ...filters, ...patch });

  return (
    <>
      <Badge badgeContent={activeCount} color="primary">
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<SlidersHorizontal size={16} />}
          onClick={(e) => setAnchorEl(e.currentTarget)}
        >
          Filters
        </Button>
      </Badge>

      <Popover
        open={!!anchorEl}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        slotProps={{ paper: { sx: { p: 2.5, width: 300 } } }}
      >
        <Stack spacing={2}>
          <Typography variant="subtitle2">Filter Transactions</Typography>

          <TextField
            select
            size="small"
            label="Type"
            value={filters.type ?? ''}
            onChange={(e) => update({ type: (e.target.value || undefined) as typeof filters.type })}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="income">Income</MenuItem>
            <MenuItem value="expense">Expense</MenuItem>
          </TextField>

          <TextField
            select
            size="small"
            label="Category"
            value={filters.categoryId ?? ''}
            onChange={(e) => update({ categoryId: e.target.value || undefined })}
          >
            <MenuItem value="">All</MenuItem>
            {categories.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            size="small"
            label="Account"
            value={filters.accountId ?? ''}
            onChange={(e) => update({ accountId: e.target.value || undefined })}
          >
            <MenuItem value="">All</MenuItem>
            {accounts.map((a) => (
              <MenuItem key={a.id} value={a.id}>
                {a.name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            size="small"
            label="Payment Method"
            value={filters.paymentMethod ?? ''}
            onChange={(e) => update({ paymentMethod: (e.target.value || undefined) as typeof filters.paymentMethod })}
          >
            <MenuItem value="">All</MenuItem>
            {PAYMENT_METHODS.map((pm) => (
              <MenuItem key={pm} value={pm}>
                {PAYMENT_METHOD_LABELS[pm]}
              </MenuItem>
            ))}
          </TextField>

          <Divider />

          <Stack direction="row" spacing={1}>
            <TextField
              size="small"
              label="From"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={filters.dateFrom ?? ''}
              onChange={(e) => update({ dateFrom: e.target.value || undefined })}
              fullWidth
            />
            <TextField
              size="small"
              label="To"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={filters.dateTo ?? ''}
              onChange={(e) => update({ dateTo: e.target.value || undefined })}
              fullWidth
            />
          </Stack>

          <Stack direction="row" spacing={1}>
            <TextField
              size="small"
              label="Min ₹"
              type="number"
              value={filters.amountMin ?? ''}
              onChange={(e) => update({ amountMin: e.target.value ? Number(e.target.value) : undefined })}
              fullWidth
            />
            <TextField
              size="small"
              label="Max ₹"
              type="number"
              value={filters.amountMax ?? ''}
              onChange={(e) => update({ amountMax: e.target.value ? Number(e.target.value) : undefined })}
              fullWidth
            />
          </Stack>

          <Button color="inherit" onClick={clearFilters} disabled={activeCount === 0}>
            Clear all filters
          </Button>
        </Stack>
      </Popover>
    </>
  );
}

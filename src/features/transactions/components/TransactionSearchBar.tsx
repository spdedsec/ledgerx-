import { TextField, InputAdornment } from '@mui/material';
import { Search } from 'lucide-react';
import { useTransactionUIStore } from '@/store/transaction-ui.store';

export function TransactionSearchBar() {
  const filters = useTransactionUIStore((s) => s.filters);
  const setFilters = useTransactionUIStore((s) => s.setFilters);

  return (
    <TextField
      size="small"
      placeholder="Search title, notes, or amount…"
      value={filters.search ?? ''}
      onChange={(e) => setFilters({ ...filters, search: e.target.value || undefined })}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <Search size={16} />
          </InputAdornment>
        ),
      }}
      sx={{ minWidth: 260 }}
    />
  );
}

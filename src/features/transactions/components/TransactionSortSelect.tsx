import { TextField, MenuItem } from '@mui/material';

export type TransactionSortOrder = 'date_desc' | 'date_asc' | 'amount_desc' | 'amount_asc';

const SORT_LABELS: Record<TransactionSortOrder, string> = {
  date_desc: 'Newest first',
  date_asc: 'Oldest first',
  amount_desc: 'Amount: high to low',
  amount_asc: 'Amount: low to high',
};

interface TransactionSortSelectProps {
  value: TransactionSortOrder;
  onChange: (value: TransactionSortOrder) => void;
}

export function TransactionSortSelect({ value, onChange }: TransactionSortSelectProps) {
  return (
    <TextField
      select
      size="small"
      value={value}
      onChange={(e) => onChange(e.target.value as TransactionSortOrder)}
      sx={{ minWidth: 180 }}
    >
      {(Object.keys(SORT_LABELS) as TransactionSortOrder[]).map((key) => (
        <MenuItem key={key} value={key}>
          {SORT_LABELS[key]}
        </MenuItem>
      ))}
    </TextField>
  );
}

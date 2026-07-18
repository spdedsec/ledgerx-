import { Stack, IconButton, Typography } from '@mui/material';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatMonthLabel } from '@/utils/month';

interface MonthSelectorProps {
  month: string;
  onShift: (delta: number) => void;
}

export function MonthSelector({ month, onShift }: MonthSelectorProps) {
  return (
    <Stack direction="row" alignItems="center" spacing={1}>
      <IconButton size="small" onClick={() => onShift(-1)}>
        <ChevronLeft size={18} />
      </IconButton>
      <Typography variant="subtitle1" fontWeight={700} sx={{ minWidth: 140, textAlign: 'center' }}>
        {formatMonthLabel(month)}
      </Typography>
      <IconButton size="small" onClick={() => onShift(1)}>
        <ChevronRight size={18} />
      </IconButton>
    </Stack>
  );
}

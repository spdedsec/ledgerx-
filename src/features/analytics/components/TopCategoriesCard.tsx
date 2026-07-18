import { Card, Typography, Stack, Box, LinearProgress } from '@mui/material';
import { formatCurrency } from '@/utils/format';
import type { CategorySlice } from '@/hooks/useAnalytics';

interface TopCategoriesCardProps {
  categories: CategorySlice[];
}

export function TopCategoriesCard({ categories }: TopCategoriesCardProps) {
  const max = Math.max(...categories.map((c) => c.amount), 1);

  return (
    <Card sx={{ p: 2.5 }}>
      <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
        Top Categories (This Month)
      </Typography>

      {categories.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
          No expenses recorded this month yet.
        </Typography>
      )}

      <Stack spacing={1.75}>
        {categories.map((c) => (
          <Box key={c.categoryId}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
              <Typography variant="body2" fontWeight={600}>
                {c.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {formatCurrency(c.amount)}
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={(c.amount / max) * 100}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: c.color + '1A',
                '& .MuiLinearProgress-bar': { bgcolor: c.color, borderRadius: 3 },
              }}
            />
          </Box>
        ))}
      </Stack>
    </Card>
  );
}

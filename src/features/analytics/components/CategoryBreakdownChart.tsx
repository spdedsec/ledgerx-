import { useTheme, Box, Stack, Typography } from '@mui/material';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartCard } from './ChartCard';
import { formatCurrency } from '@/utils/format';
import type { CategorySlice } from '@/hooks/useAnalytics';

interface CategoryBreakdownChartProps {
  slices: CategorySlice[];
  index?: number;
}

export function CategoryBreakdownChart({ slices, index = 0 }: CategoryBreakdownChartProps) {
  const theme = useTheme();
  const top = slices.slice(0, 6);
  const othersTotal = slices.slice(6).reduce((s, c) => s + c.amount, 0);
  const chartData =
    othersTotal > 0 ? [...top, { categoryId: 'others', name: 'Others', color: '#9AA0A6', amount: othersTotal }] : top;

  if (chartData.length === 0) {
    return (
      <ChartCard title="Category Breakdown" index={index}>
        <Box sx={{ height: '100%', display: 'grid', placeItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            No expenses recorded this month yet.
          </Typography>
        </Box>
      </ChartCard>
    );
  }

  return (
    <ChartCard title="Category Breakdown" index={index}>
      <Stack direction="row" sx={{ height: '100%' }} alignItems="center">
        <Box sx={{ flex: 1, height: '100%' }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={chartData} dataKey="amount" nameKey="name" innerRadius="60%" outerRadius="90%" paddingAngle={2}>
                {chartData.map((slice) => (
                  <Cell key={slice.categoryId} fill={slice.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  background: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: 10,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Box>
        <Stack spacing={0.75} sx={{ minWidth: 130, pl: 1 }}>
          {chartData.map((slice) => (
            <Stack key={slice.categoryId} direction="row" alignItems="center" spacing={1}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: slice.color, flexShrink: 0 }} />
              <Typography variant="caption" color="text.secondary" noWrap>
                {slice.name}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Stack>
    </ChartCard>
  );
}

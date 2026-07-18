import { useTheme } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartCard } from './ChartCard';
import { formatCurrency } from '@/utils/format';
import type { WeeklyPoint } from '@/hooks/useAnalytics';

interface WeeklySpendingChartProps {
  data: WeeklyPoint[];
  index?: number;
}

export function WeeklySpendingChart({ data, index = 0 }: WeeklySpendingChartProps) {
  const theme = useTheme();

  return (
    <ChartCard title="Weekly Spending (Last 8 Weeks)" index={index}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
          <XAxis dataKey="label" tick={{ fill: theme.palette.text.secondary, fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => formatCurrency(v)}
            width={70}
          />
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 10,
            }}
          />
          <Bar dataKey="expense" name="Expense" fill={theme.palette.secondary.main} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

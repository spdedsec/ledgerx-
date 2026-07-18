import { useTheme } from '@mui/material';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartCard } from './ChartCard';
import { formatCurrency } from '@/utils/format';
import type { DailyPoint } from '@/hooks/useAnalytics';

interface DailySpendingChartProps {
  data: DailyPoint[];
  index?: number;
}

export function DailySpendingChart({ data, index = 0 }: DailySpendingChartProps) {
  const theme = useTheme();

  return (
    <ChartCard title="Daily Spending (Last 30 Days)" index={index}>
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="dailySpendingFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={theme.palette.primary.main} stopOpacity={0.35} />
              <stop offset="100%" stopColor={theme.palette.primary.main} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval={4}
          />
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
          <Area
            type="monotone"
            dataKey="expense"
            name="Expense"
            stroke={theme.palette.primary.main}
            fill="url(#dailySpendingFill)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

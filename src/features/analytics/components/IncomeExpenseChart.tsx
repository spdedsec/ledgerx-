import { useTheme } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartCard } from './ChartCard';
import { formatCurrency } from '@/utils/format';
import type { MonthlyPoint } from '@/hooks/useAnalytics';

interface IncomeExpenseChartProps {
  data: MonthlyPoint[];
  index?: number;
}

export function IncomeExpenseChart({ data, index = 0 }: IncomeExpenseChartProps) {
  const theme = useTheme();

  return (
    <ChartCard title="Income vs Expense" index={index}>
      <ResponsiveContainer>
        <BarChart data={data} barGap={6}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
          <XAxis dataKey="label" tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} axisLine={false} tickLine={false} />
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
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="income" name="Income" fill={theme.palette.success.main} radius={[6, 6, 0, 0]} />
          <Bar dataKey="expense" name="Expense" fill={theme.palette.error.main} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

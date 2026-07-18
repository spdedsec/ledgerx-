import { useTheme } from '@mui/material';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from 'recharts';
import { ChartCard } from './ChartCard';
import { formatCurrency } from '@/utils/format';
import type { MonthlyPoint } from '@/hooks/useAnalytics';

interface CashFlowChartProps {
  data: MonthlyPoint[];
  index?: number;
}

export function CashFlowChart({ data, index = 0 }: CashFlowChartProps) {
  const theme = useTheme();

  return (
    <ChartCard title="Net Cash Flow" index={index}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} vertical={false} />
          <XAxis dataKey="label" tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis
            tick={{ fill: theme.palette.text.secondary, fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => formatCurrency(v)}
            width={70}
          />
          <ReferenceLine y={0} stroke={theme.palette.divider} />
          <Tooltip
            formatter={(value: number) => formatCurrency(value)}
            contentStyle={{
              background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 10,
            }}
          />
          <Bar dataKey="net" name="Net" radius={[6, 6, 6, 6]}>
            {data.map((d) => (
              <Cell key={d.month} fill={d.net >= 0 ? theme.palette.success.main : theme.palette.error.main} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

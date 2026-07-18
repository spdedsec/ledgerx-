import { useTheme } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartCard } from './ChartCard';
import { formatCurrency } from '@/utils/format';

interface SavingsTrendChartProps {
  data: { label: string; cumulative: number }[];
  index?: number;
}

export function SavingsTrendChart({ data, index = 0 }: SavingsTrendChartProps) {
  const theme = useTheme();

  return (
    <ChartCard title="Savings Trend" index={index}>
      <ResponsiveContainer>
        <LineChart data={data}>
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
          <Line
            type="monotone"
            dataKey="cumulative"
            name="Cumulative Savings"
            stroke={theme.palette.warning.main}
            strokeWidth={2.5}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}

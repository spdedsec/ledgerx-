import { Box, Skeleton } from '@mui/material';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, ArrowLeftRight } from 'lucide-react';
import { StatCard } from './StatCard';
import { useDashboardStats } from '@/hooks';
import { darkPalette } from '@/constants/theme.constants';

export function StatsGrid() {
  const { stats, isLoading } = useDashboardStats();

  if (isLoading || !stats) {
    return (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} variant="rounded" height={112} sx={{ borderRadius: 5 }} />
        ))}
      </Box>
    );
  }

  const cards = [
    { label: 'Balance', value: stats.balance, icon: Wallet, accentColor: darkPalette.primary.main },
    { label: 'Income (this month)', value: stats.monthIncome, icon: TrendingUp, accentColor: darkPalette.income },
    { label: 'Expenses (this month)', value: stats.monthExpenses, icon: TrendingDown, accentColor: darkPalette.expense },
    { label: 'Net Cash Flow', value: stats.netCashFlow, icon: ArrowLeftRight, accentColor: darkPalette.secondary.main },
    { label: 'Lifetime Savings', value: stats.lifetimeSavings, icon: PiggyBank, accentColor: darkPalette.warning.main },
  ];

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 2 }}>
      {cards.map((card, i) => (
        <StatCard key={card.label} {...card} index={i} />
      ))}
    </Box>
  );
}

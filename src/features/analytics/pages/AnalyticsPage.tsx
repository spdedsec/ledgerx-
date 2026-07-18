import { Box, Typography, Skeleton } from '@mui/material';
import { useAnalytics } from '@/hooks';
import { IncomeExpenseChart } from '../components/IncomeExpenseChart';
import { CategoryBreakdownChart } from '../components/CategoryBreakdownChart';
import { DailySpendingChart } from '../components/DailySpendingChart';
import { WeeklySpendingChart } from '../components/WeeklySpendingChart';
import { SavingsTrendChart } from '../components/SavingsTrendChart';
import { CashFlowChart } from '../components/CashFlowChart';
import { TopCategoriesCard } from '../components/TopCategoriesCard';
import { LargestTransactionsCard } from '../components/LargestTransactionsCard';

export function AnalyticsPage() {
  const { data, isLoading } = useAnalytics(6);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h4" fontWeight={800}>
        Analytics
      </Typography>

      {isLoading || !data ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 2 }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={320} sx={{ borderRadius: 5 }} />
          ))}
        </Box>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' },
            gap: 3,
          }}
        >
          <IncomeExpenseChart data={data.monthly} index={0} />
          <CategoryBreakdownChart slices={data.categoryBreakdown} index={1} />
          <DailySpendingChart data={data.daily} index={2} />
          <WeeklySpendingChart data={data.weekly} index={3} />
          <SavingsTrendChart data={data.savingsTrend} index={4} />
          <CashFlowChart data={data.monthly} index={5} />
          <TopCategoriesCard categories={data.topCategories} />
          <LargestTransactionsCard transactions={data.largestTransactions} />
        </Box>
      )}
    </Box>
  );
}

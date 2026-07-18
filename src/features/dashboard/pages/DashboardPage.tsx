import { Box, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { StatsGrid } from '../components/StatsGrid';
import { QuickAddCard } from '../components/QuickAddCard';
import { RecentTransactionsCard } from '../components/RecentTransactionsCard';
import { MonthlyBudgetStatusCard } from '../components/MonthlyBudgetStatusCard';
import { UpcomingBillsCard } from '../components/UpcomingBillsCard';

export function DashboardPage() {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
    >
      <Typography variant="h4" fontWeight={800}>
        Dashboard
      </Typography>

      <StatsGrid />

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
          gap: 3,
          alignItems: 'start',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <RecentTransactionsCard />
          <MonthlyBudgetStatusCard />
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <QuickAddCard />
          <UpcomingBillsCard />
        </Box>
      </Box>
    </Box>
  );
}

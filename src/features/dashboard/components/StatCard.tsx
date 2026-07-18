import { Card, Stack, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import type { ComponentType } from 'react';
import type { LucideProps } from 'lucide-react';
import { AnimatedNumber } from '@/components/common/AnimatedNumber';
import { formatCurrency } from '@/utils/format';

interface StatCardProps {
  label: string;
  value: number;
  icon: ComponentType<LucideProps>;
  accentColor: string;
  index?: number;
}

export function StatCard({ label, value, icon: Icon, accentColor, index = 0 }: StatCardProps) {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      sx={{
        p: 2.5,
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        minWidth: 0,
        '&:hover': { boxShadow: 4, borderColor: accentColor + '55' },
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="body2" color="text.secondary" fontWeight={600}>
          {label}
        </Typography>
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: '10px',
            display: 'grid',
            placeItems: 'center',
            bgcolor: accentColor + '1F',
            color: accentColor,
            flexShrink: 0,
          }}
        >
          <Icon size={17} />
        </Box>
      </Stack>
      <Typography variant="h4" fontWeight={800} noWrap>
        <AnimatedNumber value={value} formatter={formatCurrency} />
      </Typography>
    </Card>
  );
}

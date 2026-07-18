import { Card, Typography, Box } from '@mui/material';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  height?: number;
  index?: number;
  children: ReactNode;
}

export function ChartCard({ title, height = 280, index = 0, children }: ChartCardProps) {
  return (
    <Card
      component={motion.div}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04, ease: 'easeOut' }}
      sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}
    >
      <Typography variant="h6" fontWeight={700}>
        {title}
      </Typography>
      <Box sx={{ width: '100%', height }}>{children}</Box>
    </Card>
  );
}

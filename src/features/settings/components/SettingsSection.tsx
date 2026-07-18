import { Card, Typography, Stack } from '@mui/material';
import type { ReactNode } from 'react';

interface SettingsSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function SettingsSection({ title, description, children }: SettingsSectionProps) {
  return (
    <Card sx={{ p: 2.5 }}>
      <Typography variant="h6" fontWeight={700}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
          {description}
        </Typography>
      )}
      <Stack spacing={2} sx={{ mt: description ? 0 : 2 }}>
        {children}
      </Stack>
    </Card>
  );
}

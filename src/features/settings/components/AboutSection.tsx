import { Box, Typography, Stack } from '@mui/material';
import { RADIUS } from '@/constants/theme.constants';
import { SettingsSection } from './SettingsSection';

export function AboutSection() {
  return (
    <SettingsSection title="About">
      <Stack direction="row" alignItems="center" spacing={1.5}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: `${RADIUS.sm}px`,
            background: (t) => `linear-gradient(135deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
            flexShrink: 0,
          }}
        />
        <Box>
          <Typography variant="body1" fontWeight={700}>
            Ledger
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Know where every rupee goes. Version 0.1.0
          </Typography>
        </Box>
      </Stack>
      <Typography variant="body2" color="text.secondary">
        Offline-first personal finance tracker. All data stays on this device — no backend, no account, no
        cloud sync.
      </Typography>
    </SettingsSection>
  );
}

import { Box, Stack, Typography, IconButton, Tooltip } from '@mui/material';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { TOPBAR_HEIGHT } from '@/constants/theme.constants';
import { NAV_ITEMS } from '@/constants/navigation.constants';
import { useThemeStore } from '@/store/theme.store';

const PREFERENCE_CYCLE = ['light', 'dark', 'system'] as const;

const PREFERENCE_ICON = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} as const;

export function TopBar() {
  const { pathname } = useLocation();
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);

  const currentTitle = NAV_ITEMS.find((n) => n.path === pathname)?.label ?? 'Ledger';
  const Icon = PREFERENCE_ICON[preference];

  const cyclePreference = () => {
    const idx = PREFERENCE_CYCLE.indexOf(preference);
    const next = PREFERENCE_CYCLE[(idx + 1) % PREFERENCE_CYCLE.length]!;
    setPreference(next);
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{
        height: TOPBAR_HEIGHT,
        px: 3,
        borderBottom: (t) => `1px solid ${t.palette.divider}`,
        position: 'sticky',
        top: 0,
        zIndex: 10,
        bgcolor: (t) => t.palette.background.default + 'CC',
        backdropFilter: 'blur(12px)',
      }}
    >
      <Typography variant="h6" fontWeight={700}>
        {currentTitle}
      </Typography>
      <Box>
        <Tooltip title={`Theme: ${preference}`}>
          <IconButton onClick={cyclePreference} size="small">
            <Icon size={18} />
          </IconButton>
        </Tooltip>
      </Box>
    </Stack>
  );
}

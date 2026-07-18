import { Box, Stack, Typography, IconButton, Tooltip } from '@mui/material';
import { PanelLeftClose, PanelLeftOpen, Keyboard } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS } from '@/constants/navigation.constants';
import { SIDEBAR_WIDTH, SIDEBAR_WIDTH_COLLAPSED, RADIUS } from '@/constants/theme.constants';
import { useUIStore } from '@/store/ui.store';

export function Sidebar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const openShortcutsHelp = useUIStore((s) => s.openShortcutsHelp);

  const width = collapsed ? SIDEBAR_WIDTH_COLLAPSED : SIDEBAR_WIDTH;

  return (
    <Box
      component={motion.aside}
      animate={{ width }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      sx={{
        height: '100vh',
        position: 'sticky',
        top: 0,
        display: 'flex',
        flexDirection: 'column',
        borderRight: (t) => `1px solid ${t.palette.divider}`,
        bgcolor: 'background.paper',
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ px: 2.5, py: 3 }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: `${RADIUS.sm}px`,
            background: (t) => `linear-gradient(135deg, ${t.palette.primary.main}, ${t.palette.secondary.main})`,
            flexShrink: 0,
          }}
        />
        {!collapsed && (
          <Typography variant="h6" fontWeight={800} noWrap>
            Ledger
          </Typography>
        )}
      </Stack>

      <Stack spacing={0.5} sx={{ px: 1.5, flex: 1 }}>
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.path;
          const Icon = item.icon;
          return (
            <Box
              key={item.path}
              component={motion.button}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate(item.path)}
              sx={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                border: 'none',
                cursor: 'pointer',
                bgcolor: 'transparent',
                color: active ? 'primary.main' : 'text.secondary',
                borderRadius: `${RADIUS.md}px`,
                px: 1.5,
                py: 1.25,
                fontFamily: 'inherit',
                textAlign: 'left',
                overflow: 'hidden',
                '&:hover': { bgcolor: 'action.hover', color: active ? 'primary.main' : 'text.primary' },
              }}
            >
              {active && (
                <Box
                  component={motion.div}
                  layoutId="sidebar-active"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    bgcolor: (t) => t.palette.primary.main + '1A',
                    borderRadius: `${RADIUS.md}px`,
                  }}
                />
              )}
              <Icon size={20} style={{ position: 'relative', zIndex: 1, flexShrink: 0 }} />
              {!collapsed && (
                <Typography variant="body2" fontWeight={600} sx={{ position: 'relative', zIndex: 1 }} noWrap>
                  {item.label}
                </Typography>
              )}
            </Box>
          );
        })}
      </Stack>

      <Box sx={{ p: 1.5, display: 'flex', gap: 0.5 }}>
        <Tooltip title="Keyboard shortcuts (?)" placement="right">
          <IconButton onClick={openShortcutsHelp} size="small" sx={{ color: 'text.secondary' }}>
            <Keyboard size={18} />
          </IconButton>
        </Tooltip>
        <Tooltip title={collapsed ? 'Expand' : 'Collapse'} placement="right">
          <IconButton onClick={toggleSidebar} size="small" sx={{ color: 'text.secondary' }}>
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}

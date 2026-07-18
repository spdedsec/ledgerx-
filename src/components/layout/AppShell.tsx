import { Suspense } from 'react';
import { Box, Skeleton } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { ShortcutsHelpDialog } from '@/components/common/ShortcutsHelpDialog';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { TransactionFormDialog } from '@/features/transactions/components/TransactionFormDialog';
import { useKeyboardShortcuts } from '@/hooks';
import { useUIStore } from '@/store/ui.store';

function PageFallback() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Skeleton variant="rounded" height={40} width={240} sx={{ borderRadius: 3 }} />
      <Skeleton variant="rounded" height={300} sx={{ borderRadius: 5 }} />
    </Box>
  );
}

export function AppShell() {
  useKeyboardShortcuts();
  const quickAddOpen = useUIStore((s) => s.quickAddOpen);
  const closeQuickAdd = useUIStore((s) => s.closeQuickAdd);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <TopBar />
        <Box component="main" sx={{ flex: 1, p: 3 }}>
          <ErrorBoundary>
            <Suspense fallback={<PageFallback />}>
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </Box>
      </Box>

      <TransactionFormDialog open={quickAddOpen} onClose={closeQuickAdd} />
      <ShortcutsHelpDialog />
    </Box>
  );
}

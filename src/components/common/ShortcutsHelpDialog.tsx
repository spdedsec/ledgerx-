import { Dialog, DialogTitle, DialogContent, Stack, Typography, Chip } from '@mui/material';
import { useUIStore } from '@/store/ui.store';

const SHORTCUTS: { keys: string[]; description: string }[] = [
  { keys: ['n'], description: 'Add a transaction' },
  { keys: ['/'], description: 'Go to Transactions & search' },
  { keys: ['g', 'd'], description: 'Go to Dashboard' },
  { keys: ['g', 't'], description: 'Go to Transactions' },
  { keys: ['g', 'c'], description: 'Go to Categories' },
  { keys: ['g', 'b'], description: 'Go to Budgets' },
  { keys: ['g', 'a'], description: 'Go to Analytics' },
  { keys: ['g', 'r'], description: 'Go to Recurring' },
  { keys: ['g', 's'], description: 'Go to Settings' },
  { keys: ['?'], description: 'Show this help' },
];

export function ShortcutsHelpDialog() {
  const open = useUIStore((s) => s.shortcutsHelpOpen);
  const close = useUIStore((s) => s.closeShortcutsHelp);

  return (
    <Dialog open={open} onClose={close} maxWidth="xs" fullWidth>
      <DialogTitle>Keyboard Shortcuts</DialogTitle>
      <DialogContent>
        <Stack spacing={1.5} sx={{ pb: 1 }}>
          {SHORTCUTS.map((s) => (
            <Stack key={s.description} direction="row" alignItems="center" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                {s.description}
              </Typography>
              <Stack direction="row" spacing={0.5}>
                {s.keys.map((k, i) => (
                  <Chip key={i} label={k} size="small" sx={{ fontFamily: 'monospace', fontWeight: 700 }} />
                ))}
              </Stack>
            </Stack>
          ))}
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

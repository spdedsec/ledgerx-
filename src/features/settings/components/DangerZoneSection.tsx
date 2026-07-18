import { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, Typography, TextField, Stack } from '@mui/material';
import { Trash2 } from 'lucide-react';
import { backupService } from '@/services/backup.service';
import { SettingsSection } from './SettingsSection';

const CONFIRM_PHRASE = 'DELETE';

export function DangerZoneSection() {
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');

  const close = () => {
    setOpen(false);
    setConfirmText('');
  };

  const handleWipe = async () => {
    await backupService.wipeAllData();
    close();
  };

  return (
    <SettingsSection title="Danger Zone" description="Irreversible actions.">
      <Button variant="outlined" color="error" startIcon={<Trash2 size={16} />} onClick={() => setOpen(true)} sx={{ alignSelf: 'flex-start' }}>
        Delete All Data
      </Button>

      <Dialog open={open} onClose={close} maxWidth="xs" fullWidth>
        <DialogTitle>Delete all data?</DialogTitle>
        <DialogContent>
          <Stack spacing={1.5}>
            <Typography variant="body2" color="text.secondary">
              This permanently removes every account, category, transaction, budget, and recurring payment.
              Categories and accounts will reset to defaults. This can't be undone.
            </Typography>
            <Typography variant="body2">
              Type <strong>{CONFIRM_PHRASE}</strong> to confirm.
            </Typography>
            <TextField
              size="small"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder={CONFIRM_PHRASE}
              autoFocus
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={close}>
            Cancel
          </Button>
          <Button color="error" variant="contained" disabled={confirmText !== CONFIRM_PHRASE} onClick={handleWipe}>
            Delete Everything
          </Button>
        </DialogActions>
      </Dialog>
    </SettingsSection>
  );
}

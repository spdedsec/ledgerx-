import { useRef, useState, type ChangeEvent } from 'react';
import { Stack, Button, Snackbar, Alert } from '@mui/material';
import { Download, FileJson, Upload } from 'lucide-react';
import { backupService } from '@/services/backup.service';
import { SettingsSection } from './SettingsSection';

export function BackupSection() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState<{ severity: 'success' | 'error'; message: string } | null>(null);

  const handleImportClick = () => fileInputRef.current?.click();

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      await backupService.importJSON(file);
      setFeedback({ severity: 'success', message: 'Backup restored successfully.' });
    } catch {
      setFeedback({ severity: 'error', message: 'Could not import that file. Make sure it is a Ledger JSON backup.' });
    }
  };

  return (
    <SettingsSection title="Backup" description="Export your data or restore from a previous backup.">
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<FileJson size={16} />}
          onClick={() => backupService.exportJSON()}
        >
          Export JSON
        </Button>
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<Download size={16} />}
          onClick={() => backupService.exportCSV()}
        >
          Export CSV
        </Button>
        <Button variant="outlined" color="inherit" startIcon={<Upload size={16} />} onClick={handleImportClick}>
          Import JSON
        </Button>
        <input ref={fileInputRef} type="file" accept="application/json" hidden onChange={handleFileChange} />
      </Stack>

      <Snackbar open={!!feedback} autoHideDuration={4000} onClose={() => setFeedback(null)}>
        {feedback ? (
          <Alert severity={feedback.severity} onClose={() => setFeedback(null)}>
            {feedback.message}
          </Alert>
        ) : undefined}
      </Snackbar>
    </SettingsSection>
  );
}

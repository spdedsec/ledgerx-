import { Snackbar, Button } from '@mui/material';
import { useTransactionUIStore } from '@/store/transaction-ui.store';

export function UndoDeleteSnackbar() {
  const pendingDeletion = useTransactionUIStore((s) => s.pendingDeletion);
  const undoDelete = useTransactionUIStore((s) => s.undoDelete);

  return (
    <Snackbar
      open={!!pendingDeletion}
      message={pendingDeletion ? `Deleted "${pendingDeletion.title}"` : ''}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      action={
        <Button color="secondary" size="small" onClick={undoDelete}>
          Undo
        </Button>
      }
    />
  );
}

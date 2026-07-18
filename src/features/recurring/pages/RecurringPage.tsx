import { useMemo, useState } from 'react';
import {
  Box,
  Stack,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Skeleton,
} from '@mui/material';
import { Plus } from 'lucide-react';
import { useRecurringPayments, useDueRecurringPayments, useCategories, useAccounts } from '@/hooks';
import { recurringService } from '@/services/recurring.service';
import type { RecurringPayment } from '@/types/entities.types';
import { DueRemindersBanner } from '../components/DueRemindersBanner';
import { RecurringRow } from '../components/RecurringRow';
import { RecurringFormDialog } from '../components/RecurringFormDialog';

export function RecurringPage() {
  const { items, isLoading } = useRecurringPayments();
  const { items: dueItems } = useDueRecurringPayments();
  const { categories } = useCategories();
  const { accounts } = useAccounts();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRecurring, setEditingRecurring] = useState<RecurringPayment | null>(null);
  const [pendingDelete, setPendingDelete] = useState<RecurringPayment | null>(null);

  const categoryById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);
  const accountById = useMemo(() => new Map(accounts.map((a) => [a.id, a])), [accounts]);
  const dueIds = useMemo(() => new Set(dueItems.map((r) => r.id)), [dueItems]);

  const openAddDialog = () => {
    setEditingRecurring(null);
    setDialogOpen(true);
  };

  const openEditDialog = (r: RecurringPayment) => {
    setEditingRecurring(r);
    setDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    await recurringService.remove(pendingDelete.id);
    setPendingDelete(null);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="h4" fontWeight={800}>
          Recurring
        </Typography>
        <Button variant="contained" startIcon={<Plus size={18} />} onClick={openAddDialog}>
          New Recurring Payment
        </Button>
      </Stack>

      <DueRemindersBanner />

      {isLoading && (
        <Stack spacing={1.25}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={62} sx={{ borderRadius: 3 }} />
          ))}
        </Stack>
      )}

      {!isLoading && items.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
          No recurring payments yet. Add subscriptions, EMIs, rent, or bills to track them here.
        </Typography>
      )}

      {!isLoading && (
        <Stack spacing={1.25}>
          {items.map((r) => (
            <RecurringRow
              key={r.id}
              recurring={r}
              category={categoryById.get(r.categoryId)}
              account={accountById.get(r.accountId)}
              isDue={dueIds.has(r.id)}
              onEdit={openEditDialog}
              onDelete={setPendingDelete}
            />
          ))}
        </Stack>
      )}

      <RecurringFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        editingRecurring={editingRecurring}
      />

      <Dialog open={!!pendingDelete} onClose={() => setPendingDelete(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Delete recurring payment?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            {pendingDelete ? `"${pendingDelete.title}" will be removed. Past transactions it created stay unaffected.` : ''}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={() => setPendingDelete(null)}>
            Cancel
          </Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

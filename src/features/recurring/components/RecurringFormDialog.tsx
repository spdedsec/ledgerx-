import { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Button,
  IconButton,
  FormControlLabel,
  Switch,
} from '@mui/material';
import { X } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { recurringSchema, type RecurringFormValues } from '@/utils/validation/recurring.schema';
import { recurringService } from '@/services/recurring.service';
import { useCategoriesByType, useActiveAccounts } from '@/hooks';
import { nowISO } from '@/utils/id';
import type { RecurringPayment } from '@/types/entities.types';

const blankValues: RecurringFormValues = {
  title: '',
  amount: 0,
  type: 'expense',
  categoryId: '',
  accountId: '',
  frequency: 'monthly',
  date: nowISO().slice(0, 10),
  reminderEnabled: true,
  notes: '',
};

interface RecurringFormDialogProps {
  open: boolean;
  onClose: () => void;
  editingRecurring?: RecurringPayment | null;
}

export function RecurringFormDialog({ open, onClose, editingRecurring }: RecurringFormDialogProps) {
  const isEditMode = !!editingRecurring;

  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RecurringFormValues>({
    resolver: zodResolver(recurringSchema),
    defaultValues: blankValues,
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editingRecurring
        ? {
            title: editingRecurring.title,
            amount: editingRecurring.amount,
            type: editingRecurring.type,
            categoryId: editingRecurring.categoryId,
            accountId: editingRecurring.accountId,
            frequency: editingRecurring.frequency,
            date: editingRecurring.nextDueDate.slice(0, 10),
            reminderEnabled: editingRecurring.reminderEnabled,
            notes: editingRecurring.notes,
          }
        : blankValues,
    );
  }, [open, editingRecurring, reset]);

  const type = watch('type');
  const { categories } = useCategoriesByType(type);
  const { accounts } = useActiveAccounts();

  const onSubmit = async (values: RecurringFormValues) => {
    if (isEditMode && editingRecurring) {
      await recurringService.update(editingRecurring.id, {
        title: values.title,
        amount: values.amount,
        type: values.type,
        categoryId: values.categoryId,
        accountId: values.accountId,
        frequency: values.frequency,
        nextDueDate: values.date,
        reminderEnabled: values.reminderEnabled,
        notes: values.notes ?? '',
      });
    } else {
      await recurringService.create({
        title: values.title,
        amount: values.amount,
        type: values.type,
        categoryId: values.categoryId,
        accountId: values.accountId,
        frequency: values.frequency,
        startDate: values.date,
        reminderEnabled: values.reminderEnabled,
        notes: values.notes,
      });
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {isEditMode ? 'Edit Recurring Payment' : 'New Recurring Payment'}
        <IconButton size="small" onClick={onClose}>
          <X size={18} />
        </IconButton>
      </DialogTitle>

      <Stack component="form" onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Stack spacing={2}>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <ToggleButtonGroup
                  exclusive
                  fullWidth
                  size="small"
                  value={field.value}
                  onChange={(_, v) => v && field.onChange(v)}
                >
                  <ToggleButton value="expense">Expense</ToggleButton>
                  <ToggleButton value="income">Income</ToggleButton>
                </ToggleButtonGroup>
              )}
            />

            <TextField
              label="Title"
              autoFocus
              fullWidth
              {...register('title')}
              error={!!errors.title}
              helperText={errors.title?.message}
            />

            <TextField
              label="Amount"
              type="number"
              fullWidth
              inputProps={{ step: '0.01', min: 0 }}
              {...register('amount')}
              error={!!errors.amount}
              helperText={errors.amount?.message}
            />

            <Controller
              name="frequency"
              control={control}
              render={({ field }) => (
                <TextField select label="Frequency" fullWidth {...field}>
                  <MenuItem value="weekly">Weekly</MenuItem>
                  <MenuItem value="monthly">Monthly</MenuItem>
                  <MenuItem value="quarterly">Quarterly</MenuItem>
                  <MenuItem value="yearly">Yearly</MenuItem>
                </TextField>
              )}
            />

            <TextField
              label={isEditMode ? 'Next Due Date' : 'Start Date'}
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              {...register('date')}
              error={!!errors.date}
              helperText={errors.date?.message}
            />

            <Controller
              name="categoryId"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  label="Category"
                  fullWidth
                  {...field}
                  error={!!errors.categoryId}
                  helperText={errors.categoryId?.message}
                >
                  {categories.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {c.name}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />

            <Controller
              name="accountId"
              control={control}
              render={({ field }) => (
                <TextField
                  select
                  label="Account"
                  fullWidth
                  {...field}
                  error={!!errors.accountId}
                  helperText={errors.accountId?.message}
                >
                  {accounts.map((a) => (
                    <MenuItem key={a.id} value={a.id}>
                      {a.name}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />

            <TextField
              label="Notes"
              fullWidth
              multiline
              minRows={2}
              {...register('notes')}
              error={!!errors.notes}
              helperText={errors.notes?.message}
            />

            <Controller
              name="reminderEnabled"
              control={control}
              render={({ field }) => (
                <FormControlLabel
                  control={<Switch checked={field.value} onChange={(e) => field.onChange(e.target.checked)} />}
                  label="Remind me when due"
                />
              )}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isEditMode ? 'Save Changes' : 'Create Recurring Payment'}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}

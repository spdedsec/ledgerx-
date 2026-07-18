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
} from '@mui/material';
import { X } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { transactionSchema, type TransactionFormValues } from '@/utils/validation/transaction.schema';
import { transactionsService } from '@/services/transactions.service';
import { useCategoriesByType, useActiveAccounts } from '@/hooks';
import { PAYMENT_METHODS, PAYMENT_METHOD_LABELS } from '@/constants/payment-methods.constants';
import { nowISO } from '@/utils/id';
import type { Transaction } from '@/types/entities.types';

const blankValues: TransactionFormValues = {
  title: '',
  amount: 0,
  type: 'expense',
  date: nowISO().slice(0, 10),
  categoryId: '',
  accountId: '',
  paymentMethod: 'other',
  notes: '',
};

function toFormValues(t: Transaction): TransactionFormValues {
  return {
    title: t.title,
    amount: t.amount,
    type: t.type,
    date: t.date.slice(0, 10),
    categoryId: t.categoryId,
    accountId: t.accountId,
    paymentMethod: t.paymentMethod,
    notes: t.notes,
  };
}

interface TransactionFormDialogProps {
  open: boolean;
  onClose: () => void;
  /** Present for edit mode; omitted for add mode. */
  editingTransaction?: Transaction | null;
}

export function TransactionFormDialog({ open, onClose, editingTransaction }: TransactionFormDialogProps) {
  const isEditMode = !!editingTransaction;

  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: blankValues,
  });

  useEffect(() => {
    if (!open) return;
    reset(editingTransaction ? toFormValues(editingTransaction) : blankValues);
  }, [open, editingTransaction, reset]);

  const type = watch('type');
  const { categories } = useCategoriesByType(type);
  const { accounts } = useActiveAccounts();

  const onSubmit = async (values: TransactionFormValues) => {
    if (isEditMode && editingTransaction) {
      await transactionsService.update(editingTransaction.id, values);
    } else {
      await transactionsService.create(values);
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {isEditMode ? 'Edit Transaction' : 'Add Transaction'}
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

            <TextField
              label="Date"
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

            <Controller
              name="paymentMethod"
              control={control}
              render={({ field }) => (
                <TextField select label="Payment Method" fullWidth {...field}>
                  {PAYMENT_METHODS.map((pm) => (
                    <MenuItem key={pm} value={pm}>
                      {PAYMENT_METHOD_LABELS[pm]}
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
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isEditMode ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}

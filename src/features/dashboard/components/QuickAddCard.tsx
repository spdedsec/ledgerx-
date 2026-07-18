import { useState } from 'react';
import {
  Card,
  Stack,
  Typography,
  TextField,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Button,
  Alert,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { transactionSchema, type TransactionFormValues } from '@/utils/validation/transaction.schema';
import { transactionsService } from '@/services/transactions.service';
import { useCategoriesByType, useActiveAccounts } from '@/hooks';
import { nowISO } from '@/utils/id';

const defaultValues: TransactionFormValues = {
  title: '',
  amount: 0,
  type: 'expense',
  date: nowISO().slice(0, 10),
  categoryId: '',
  accountId: '',
  paymentMethod: 'other',
  notes: '',
};

export function QuickAddCard() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues,
  });

  const type = watch('type');
  const { categories } = useCategoriesByType(type);
  const { accounts } = useActiveAccounts();

  const onSubmit = async (values: TransactionFormValues) => {
    setSubmitError(null);
    try {
      await transactionsService.create(values);
      reset({ ...defaultValues, type: values.type });
    } catch {
      setSubmitError('Could not save the transaction. Please try again.');
    }
  };

  return (
    <Card sx={{ p: 2.5 }}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <Plus size={18} />
        <Typography variant="h6" fontWeight={700}>
          Quick Add
        </Typography>
      </Stack>

      <Stack component="form" onSubmit={handleSubmit(onSubmit)} spacing={2}>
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
          size="small"
          fullWidth
          {...register('title')}
          error={!!errors.title}
          helperText={errors.title?.message}
        />

        <TextField
          label="Amount"
          type="number"
          size="small"
          fullWidth
          inputProps={{ step: '0.01', min: 0 }}
          {...register('amount')}
          error={!!errors.amount}
          helperText={errors.amount?.message}
        />

        <Controller
          name="categoryId"
          control={control}
          render={({ field }) => (
            <TextField
              select
              label="Category"
              size="small"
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
              size="small"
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

        {submitError && <Alert severity="error">{submitError}</Alert>}

        <Button type="submit" variant="contained" disabled={isSubmitting} fullWidth>
          Add Transaction
        </Button>
      </Stack>
    </Card>
  );
}

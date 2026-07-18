import { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  MenuItem,
  Button,
  IconButton,
} from '@mui/material';
import { X } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { budgetSchema, type BudgetFormValues } from '@/utils/validation/budget.schema';
import { budgetsService } from '@/services/budgets.service';
import { useCategories } from '@/hooks';
import type { Budget } from '@/types/entities.types';

interface BudgetFormDialogProps {
  open: boolean;
  onClose: () => void;
  month: string;
  editingBudget?: Budget | null;
  /** category ids (or '' for overall) that already have a budget this month, to prevent duplicates */
  takenKeys: Set<string>;
}

export function BudgetFormDialog({ open, onClose, month, editingBudget, takenKeys }: BudgetFormDialogProps) {
  const isEditMode = !!editingBudget;
  const { categories } = useCategories();

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BudgetFormValues>({
    resolver: zodResolver(budgetSchema),
    defaultValues: { categoryId: '', month, amount: 0 },
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editingBudget
        ? { categoryId: editingBudget.categoryId ?? '', month: editingBudget.month, amount: editingBudget.amount }
        : { categoryId: '', month, amount: 0 },
    );
  }, [open, editingBudget, month, reset]);

  const onSubmit = async (values: BudgetFormValues) => {
    const categoryId = values.categoryId || null;
    if (isEditMode && editingBudget) {
      await budgetsService.update(editingBudget.id, { amount: values.amount });
    } else {
      await budgetsService.create({ categoryId, month: values.month, amount: values.amount });
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {isEditMode ? 'Edit Budget' : 'New Budget'}
        <IconButton size="small" onClick={onClose}>
          <X size={18} />
        </IconButton>
      </DialogTitle>

      <Stack component="form" onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Stack spacing={2.5}>
            <Controller
              name="categoryId"
              control={control}
              render={({ field }) => (
                <TextField select label="Applies to" fullWidth disabled={isEditMode} {...field}>
                  <MenuItem value="" disabled={takenKeys.has('')}>
                    Overall (all categories)
                  </MenuItem>
                  {categories.map((c) => (
                    <MenuItem key={c.id} value={c.id} disabled={takenKeys.has(c.id)}>
                      {c.name}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />

            <TextField
              label="Budget Amount"
              type="number"
              fullWidth
              inputProps={{ step: '0.01', min: 0 }}
              {...register('amount')}
              error={!!errors.amount}
              helperText={errors.amount?.message}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isEditMode ? 'Save Changes' : 'Create Budget'}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}

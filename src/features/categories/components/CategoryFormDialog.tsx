import { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  ToggleButtonGroup,
  ToggleButton,
  Button,
  IconButton,
  Alert,
} from '@mui/material';
import { X } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { categorySchema, type CategoryFormValues } from '@/utils/validation/category.schema';
import { categoriesService } from '@/services/categories.service';
import { IconPicker } from './IconPicker';
import { ColorPicker } from './ColorPicker';
import type { Category } from '@/types/entities.types';

const blankValues: CategoryFormValues = {
  name: '',
  type: 'expense',
  icon: 'Tag',
  color: '#8B7CFA',
};

interface CategoryFormDialogProps {
  open: boolean;
  onClose: () => void;
  editingCategory?: Category | null;
}

export function CategoryFormDialog({ open, onClose, editingCategory }: CategoryFormDialogProps) {
  const isEditMode = !!editingCategory;

  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: blankValues,
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editingCategory
        ? {
            name: editingCategory.name,
            type: editingCategory.type,
            icon: editingCategory.icon,
            color: editingCategory.color,
          }
        : blankValues,
    );
  }, [open, editingCategory, reset]);

  const icon = watch('icon');
  const color = watch('color');

  const onSubmit = async (values: CategoryFormValues) => {
    try {
      if (isEditMode && editingCategory) {
        await categoriesService.update(editingCategory.id, values);
      } else {
        await categoriesService.create(values);
      }
      onClose();
    } catch {
      setError('root', { message: 'Could not save the category. Please try again.' });
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {isEditMode ? 'Edit Category' : 'New Category'}
        <IconButton size="small" onClick={onClose}>
          <X size={18} />
        </IconButton>
      </DialogTitle>

      <Stack component="form" onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Stack spacing={2.5}>
            <TextField
              label="Name"
              autoFocus
              fullWidth
              {...register('name')}
              error={!!errors.name}
              helperText={errors.name?.message}
            />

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
                  <ToggleButton value="both">Both</ToggleButton>
                </ToggleButtonGroup>
              )}
            />

            <IconPicker
              value={icon}
              onChange={(v) => setValue('icon', v, { shouldValidate: true, shouldDirty: true })}
              accentColor={color}
            />

            <ColorPicker
              value={color}
              onChange={(v) => setValue('color', v, { shouldValidate: true, shouldDirty: true })}
            />

            {errors.root && <Alert severity="error">{errors.root.message}</Alert>}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {isEditMode ? 'Save Changes' : 'Create Category'}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
}

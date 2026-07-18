import { useState } from 'react';
import {
  Box,
  Stack,
  Typography,
  Button,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Skeleton,
} from '@mui/material';
import { Plus, Tag } from 'lucide-react';
import { useCategories } from '@/hooks';
import { categoriesService } from '@/services/categories.service';
import type { Category, TransactionType } from '@/types/entities.types';
import { CategoryCard } from '../components/CategoryCard';
import { CategoryFormDialog } from '../components/CategoryFormDialog';

const SECTIONS: { key: TransactionType | 'both'; label: string }[] = [
  { key: 'expense', label: 'Expense' },
  { key: 'income', label: 'Income' },
  { key: 'both', label: 'Both' },
];

export function CategoriesPage() {
  const { categories, isLoading } = useCategories();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Category | null>(null);
  const [blockedMessage, setBlockedMessage] = useState<string | null>(null);

  const openAddDialog = () => {
    setEditingCategory(null);
    setDialogOpen(true);
  };

  const openEditDialog = (c: Category) => {
    setEditingCategory(c);
    setDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    const result = await categoriesService.remove(pendingDelete.id);
    if (!result.deleted) {
      setBlockedMessage(result.reason ?? 'This category could not be deleted.');
    }
    setPendingDelete(null);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Typography variant="h4" fontWeight={800}>
          Categories
        </Typography>
        <Button variant="contained" startIcon={<Plus size={18} />} onClick={openAddDialog}>
          New Category
        </Button>
      </Stack>

      {isLoading && (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 1.5 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={62} sx={{ borderRadius: 3 }} />
          ))}
        </Box>
      )}

      {!isLoading && categories.length === 0 && (
        <Stack alignItems="center" spacing={1.5} sx={{ py: 8 }}>
          <Tag size={28} style={{ opacity: 0.4 }} />
          <Typography variant="body1" color="text.secondary">
            No categories yet.
          </Typography>
          <Button variant="outlined" onClick={openAddDialog}>
            Create your first category
          </Button>
        </Stack>
      )}

      {!isLoading &&
        SECTIONS.map((section) => {
          const items = categories.filter((c) => c.type === section.key);
          if (items.length === 0) return null;
          return (
            <Box key={section.key}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5 }}>
                {section.label}
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 1.5,
                }}
              >
                {items.map((c, i) => (
                  <CategoryCard
                    key={c.id}
                    category={c}
                    index={i}
                    onEdit={openEditDialog}
                    onDelete={setPendingDelete}
                  />
                ))}
              </Box>
            </Box>
          );
        })}

      <CategoryFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        editingCategory={editingCategory}
      />

      <Dialog open={!!pendingDelete} onClose={() => setPendingDelete(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Delete category?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            {pendingDelete
              ? `"${pendingDelete.name}" will be permanently removed. This can't be undone.`
              : ''}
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

      <Snackbar open={!!blockedMessage} autoHideDuration={4000} onClose={() => setBlockedMessage(null)}>
        <Alert severity="warning" onClose={() => setBlockedMessage(null)}>
          {blockedMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}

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
import { useBudgetStatus, useCategories } from '@/hooks';
import { budgetsService, type BudgetStatus } from '@/services/budgets.service';
import { currentMonthKey } from '@/utils/format';
import { shiftMonth } from '@/utils/month';
import { MonthSelector } from '../components/MonthSelector';
import { BudgetProgressCard } from '../components/BudgetProgressCard';
import { BudgetFormDialog } from '../components/BudgetFormDialog';
import { BudgetHistoryTable } from '../components/BudgetHistoryTable';
import type { Budget } from '@/types/entities.types';

export function BudgetsPage() {
  const [month, setMonth] = useState(currentMonthKey());
  const { status, isLoading } = useBudgetStatus(month);
  const { categories } = useCategories();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);
  const [pendingDelete, setPendingDelete] = useState<BudgetStatus | null>(null);

  const categoryById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);
  const overall = status.find((s) => s.budget.categoryId === null);
  const categoryBudgets = status.filter((s) => s.budget.categoryId !== null);

  const takenKeys = new Set<string>(status.map((s) => s.budget.categoryId ?? ''));

  const openAddDialog = () => {
    setEditingBudget(null);
    setDialogOpen(true);
  };

  const openEditDialog = (budget: Budget) => {
    setEditingBudget(budget);
    setDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    await budgetsService.remove(pendingDelete.budget.id);
    setPendingDelete(null);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" useFlexGap>
        <Typography variant="h4" fontWeight={800}>
          Budgets
        </Typography>
        <Stack direction="row" alignItems="center" spacing={2}>
          <MonthSelector month={month} onShift={(delta) => setMonth(shiftMonth(month, delta))} />
          <Button variant="contained" startIcon={<Plus size={18} />} onClick={openAddDialog}>
            Add Budget
          </Button>
        </Stack>
      </Stack>

      {isLoading ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 1.5 }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} variant="rounded" height={110} sx={{ borderRadius: 5 }} />
          ))}
        </Box>
      ) : (
        <>
          <Box>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5 }}>
              Overall
            </Typography>
            {overall ? (
              <BudgetProgressCard
                status={overall}
                onEdit={() => openEditDialog(overall.budget)}
                onDelete={() => setPendingDelete(overall)}
              />
            ) : (
              <Typography variant="body2" color="text.secondary">
                No overall budget set for {month}. Add one to track total monthly spend.
              </Typography>
            )}
          </Box>

          {categoryBudgets.length > 0 && (
            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1.5 }}>
                By Category
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: 1.5,
                }}
              >
                {categoryBudgets.map((s, i) => (
                  <BudgetProgressCard
                    key={s.budget.id}
                    status={s}
                    category={categoryById.get(s.budget.categoryId!)}
                    index={i}
                    onEdit={() => openEditDialog(s.budget)}
                    onDelete={() => setPendingDelete(s)}
                  />
                ))}
              </Box>
            </Box>
          )}
        </>
      )}

      <BudgetHistoryTable currentMonth={month} />

      <BudgetFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        month={month}
        editingBudget={editingBudget}
        takenKeys={takenKeys}
      />

      <Dialog open={!!pendingDelete} onClose={() => setPendingDelete(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Delete budget?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary">
            {pendingDelete?.budget.categoryId
              ? `The budget for "${categoryById.get(pendingDelete.budget.categoryId)?.name ?? 'this category'}" will be removed.`
              : 'The overall monthly budget will be removed.'}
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

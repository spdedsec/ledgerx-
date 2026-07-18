import { z } from 'zod';

export const budgetSchema = z.object({
  categoryId: z.string(), // '' means overall budget for the month
  month: z.string().regex(/^\d{4}-\d{2}$/, 'Invalid month'),
  amount: z.coerce.number().positive('Amount must be greater than 0'),
});

export type BudgetFormValues = z.infer<typeof budgetSchema>;

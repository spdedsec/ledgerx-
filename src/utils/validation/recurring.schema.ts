import { z } from 'zod';

export const recurringSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(80, 'Keep it under 80 characters'),
  amount: z.coerce.number().positive('Amount must be greater than 0'),
  type: z.enum(['income', 'expense']),
  categoryId: z.string().min(1, 'Choose a category'),
  accountId: z.string().min(1, 'Choose an account'),
  frequency: z.enum(['weekly', 'monthly', 'quarterly', 'yearly']),
  date: z.string().min(1, 'Date is required'),
  reminderEnabled: z.boolean(),
  notes: z.string().max(280, 'Keep notes under 280 characters').optional().default(''),
});

export type RecurringFormValues = z.infer<typeof recurringSchema>;

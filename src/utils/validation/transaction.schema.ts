import { z } from 'zod';

export const transactionSchema = z.object({
  title: z.string().trim().min(1, 'Title is required').max(80, 'Keep it under 80 characters'),
  amount: z.coerce.number().positive('Amount must be greater than 0'),
  type: z.enum(['income', 'expense']),
  date: z.string().min(1, 'Date is required'),
  categoryId: z.string().min(1, 'Choose a category'),
  accountId: z.string().min(1, 'Choose an account'),
  paymentMethod: z.enum(['cash', 'card', 'upi', 'netbanking', 'wallet', 'other']),
  notes: z.string().max(280, 'Keep notes under 280 characters').optional().default(''),
});

export type TransactionFormValues = z.infer<typeof transactionSchema>;

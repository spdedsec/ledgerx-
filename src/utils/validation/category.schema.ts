import { z } from 'zod';

export const categorySchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(40, 'Keep it under 40 characters'),
  type: z.enum(['income', 'expense', 'both']),
  icon: z.string().min(1, 'Choose an icon'),
  color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Enter a valid hex color'),
});

export type CategoryFormValues = z.infer<typeof categorySchema>;

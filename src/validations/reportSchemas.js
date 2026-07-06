import { z } from 'zod';
export const reportSchema = z.object({
  reportType: z.string().min(1, 'Select report type'),
  description: z.string().min(10, 'Please explain the issue in at least 10 characters').max(1000, 'Keep description under 1000 characters'),
  evidence: z.any().optional(),
});

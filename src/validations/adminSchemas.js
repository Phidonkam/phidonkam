import { z } from 'zod';
export const rejectionReasonSchema = z.object({ reason: z.string().min(3, 'Reason is required') });
export const suspensionReasonSchema = rejectionReasonSchema;
export const kycReviewSchema = z.object({ remarks: z.string().min(3, 'Remarks are required') });
export const reviewModerationSchema = rejectionReasonSchema;
export const fraudResolutionSchema = z.object({ note: z.string().min(3, 'Resolution note is required') });
export const featuredServiceSchema = z.object({ featuredUntil: z.string().optional() });

import { z } from 'zod';
const maxFile = 5 * 1024 * 1024;
const allowed = ['image/jpeg','image/png','image/webp','application/pdf'];
export const kycUploadSchema = z.object({
  documentType: z.string().min(1, 'Select document type'),
  documentNumber: z.string().optional(),
  file: z.any().refine((f)=> f?.[0] || f instanceof File, 'Document file is required').refine((f)=> { const file = f?.[0] || f; return !file || file.size <= maxFile; }, 'File must be 5MB or less').refine((f)=> { const file = f?.[0] || f; return !file || allowed.includes(file.type); }, 'Only JPG, PNG, WEBP or PDF allowed'),
});
export const kycResubmitSchema = kycUploadSchema;

import { z } from 'zod';
const phone = z.string().min(7, 'Phone number is required');
export const bookingSchema = z.object({ bookingDate: z.string().min(1, 'Date is required'), bookingTime: z.string().min(1, 'Time is required'), customerPhone: phone, address: z.string().min(5, 'Address is required'), customerNote: z.string().max(500, 'Note is too long').optional().or(z.literal('')) }).refine((v) => !v.bookingDate || new Date(`${v.bookingDate}T00:00:00`) >= new Date(new Date().toDateString()), { path: ['bookingDate'], message: 'Date cannot be in the past' });
export const cancellationSchema = z.object({ reason: z.string().max(300).optional().or(z.literal('')) });
export const rejectionSchema = z.object({ reason: z.string().min(3, 'Reason is required').max(300) });

import { z } from 'zod';

const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
const password = z.string().min(6, 'Password must be at least 6 characters');
const confirmPasswordRefine = (data) => data.password === data.confirmPassword;
const confirmPasswordMessage = { message: 'Passwords do not match', path: ['confirmPassword'] };

export const loginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const customerRegisterSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.email('Enter a valid email address'),
  phone: z.string().regex(phoneRegex, 'Enter a valid phone number'),
  password,
  confirmPassword: z.string().min(1, 'Confirm your password'),
  acceptTerms: z.literal(true, { error: 'You must accept the terms' }),
}).refine(confirmPasswordRefine, confirmPasswordMessage);

export const providerRegisterSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.email('Enter a valid email address'),
  phone: z.string().regex(phoneRegex, 'Enter a valid phone number'),
  password,
  confirmPassword: z.string().min(1, 'Confirm your password'),
  businessName: z.string().min(2, 'Business name is required'),
  businessDescription: z.string().min(10, 'Business description is required'),
  businessCategory: z.string().min(1, 'Select a category'),
  businessLocationId: z.string().min(1, 'Select a location'),
  businessLocationName: z.string().optional(),
  businessPhone: z.string().regex(phoneRegex, 'Enter a valid business phone'),
  businessWhatsapp: z.string().optional(),
  acceptTerms: z.literal(true, { error: 'You must accept provider terms' }),
}).refine(confirmPasswordRefine, confirmPasswordMessage);

export const forgotPasswordSchema = z.object({
  email: z.email('Enter a valid email address'),
});

export const profileUpdateSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  phone: z.string().regex(phoneRegex, 'Enter a valid phone number').or(z.literal('')),
  photoURL: z.string().url('Enter a valid image URL').or(z.literal('')).optional(),
  businessName: z.string().optional(),
  businessDescription: z.string().optional(),
  businessPhone: z.string().optional(),
  businessWhatsapp: z.string().optional(),
});

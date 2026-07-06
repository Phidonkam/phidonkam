import { z } from 'zod';

const phoneRegex = /^[+]?[(]?[0-9][0-9\s().-]{7,18}$/;
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

export const businessHoursSchema = z.record(z.string(), z.object({
  isClosed: z.boolean().default(false),
  opensAt: z.string().optional(),
  closesAt: z.string().optional(),
}).superRefine((day, ctx) => {
  if (!day.isClosed) {
    if (!day.opensAt || !timeRegex.test(day.opensAt)) ctx.addIssue({ code: 'custom', path: ['opensAt'], message: 'Opening time is required.' });
    if (!day.closesAt || !timeRegex.test(day.closesAt)) ctx.addIssue({ code: 'custom', path: ['closesAt'], message: 'Closing time is required.' });
    if (day.opensAt && day.closesAt && day.closesAt <= day.opensAt) ctx.addIssue({ code: 'custom', path: ['closesAt'], message: 'Closing time must be after opening time.' });
  }
}));

export const serviceSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  khasiTitle: z.string().optional(),
  categoryId: z.string().min(1, 'Category is required.'),
  categoryName: z.string().optional(),
  categorySlug: z.string().optional(),
  locationId: z.string().min(1, 'Location is required.'),
  locationName: z.string().optional(),
  locationSlug: z.string().optional(),
  description: z.string().min(20, 'Description must be at least 20 characters.'),
  serviceAreaNote: z.string().optional(),
  priceType: z.enum(['fixed', 'starting_from', 'negotiable']),
  price: z.union([z.coerce.number().min(0), z.literal(''), z.null(), z.undefined()]).optional(),
  availableNow: z.boolean().default(false),
  contactPhone: z.string().regex(phoneRegex, 'Enter a valid phone number.'),
  whatsappNumber: z.string().optional(),
  contactEmail: z.string().email('Enter a valid email.').or(z.literal('')).optional(),
  contactOptions: z.object({ phone: z.boolean(), whatsapp: z.boolean(), email: z.boolean() }).optional(),
  businessHours: businessHoursSchema.optional(),
}).superRefine((data, ctx) => {
  if (data.priceType !== 'negotiable' && (data.price === '' || data.price === null || data.price === undefined)) {
    ctx.addIssue({ code: 'custom', path: ['price'], message: 'Price is required unless negotiable.' });
  }
  if (data.whatsappNumber && !phoneRegex.test(data.whatsappNumber)) ctx.addIssue({ code: 'custom', path: ['whatsappNumber'], message: 'Enter a valid WhatsApp number.' });
});

export const defaultBusinessHours = {
  monday: { isClosed: false, opensAt: '09:00', closesAt: '18:00' },
  tuesday: { isClosed: false, opensAt: '09:00', closesAt: '18:00' },
  wednesday: { isClosed: false, opensAt: '09:00', closesAt: '18:00' },
  thursday: { isClosed: false, opensAt: '09:00', closesAt: '18:00' },
  friday: { isClosed: false, opensAt: '09:00', closesAt: '18:00' },
  saturday: { isClosed: false, opensAt: '09:00', closesAt: '17:00' },
  sunday: { isClosed: true, opensAt: '', closesAt: '' },
};

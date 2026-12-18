import { z } from 'zod';

export const INQUIRY_TYPES = [
  'Job Opportunity',
  'Internship',
  'Freelance Project',
  'Collaboration',
  'Open Source',
  'General Inquiry',
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be under 100 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(150, 'Email must be under 150 characters.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Please enter a short subject.')
    .max(140, 'Subject must be under 140 characters.'),
  inquiryType: z.enum(INQUIRY_TYPES),
  company: z.string().trim().max(100).optional().default(''),
  message: z
    .string()
    .trim()
    .min(15, 'Please share a bit more detail (at least 15 characters).')
    .max(3000, 'Message must be under 3000 characters.'),
  honeypot: z.string().max(0, 'Spam detected.').optional().default(''),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export function sanitizeText(input: string): string {
  return input.replace(/[<>]/g, '').trim();
}

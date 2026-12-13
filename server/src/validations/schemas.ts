import { z } from 'zod';

const plainText = z.string().trim();

export const contactMessageSchema = z.object({
  name: plainText.min(2).max(100),
  email: plainText
    .email()
    .max(254)
    .transform((value) => value.toLowerCase()),
  subject: plainText.min(3).max(120),
  message: plainText.min(10).max(3000),
});

export const loginSchema = z.object({
  email: z
    .email()
    .max(254)
    .transform((value) => value.toLowerCase()),
  password: z.string().min(12).max(256),
});

export const createAttractionSchema = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .max(160),
  name: plainText.min(2).max(160),
  category: plainText.min(2).max(80),
  summary: plainText.min(10).max(320),
  body: plainText.min(20).max(20_000),
  coverImageUrl: z.url().max(2048).optional(),
  imageAlt: plainText.max(240).optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  status: z.enum(['DRAFT', 'PUBLISHED']).default('DRAFT'),
});

export const createEventSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
      .max(160),
    title: plainText.min(2).max(160),
    category: plainText.min(2).max(80),
    summary: plainText.min(10).max(320),
    body: plainText.min(20).max(20_000),
    startsAt: z.iso.datetime().optional(),
    endsAt: z.iso.datetime().optional(),
    venue: plainText.max(200).optional(),
    coverImageUrl: z.url().max(2048).optional(),
    imageAlt: plainText.max(240).optional(),
    festivalId: z.string().optional(),
    status: z.enum(['DRAFT', 'PUBLISHED']).default('DRAFT'),
  })
  .refine((value) => !value.startsAt || !value.endsAt || value.endsAt >= value.startsAt, {
    message: 'Event end must be after its start.',
    path: ['endsAt'],
  });

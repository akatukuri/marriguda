import { contentRepository } from '../repositories/contentRepository.js';
import type { contactMessageSchema } from '../validations/schemas.js';
import type { z } from 'zod';

export async function createContactMessage(input: z.infer<typeof contactMessageSchema>) {
  await contentRepository.createContactMessage({
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
  });
  return { message: 'Message received.' };
}

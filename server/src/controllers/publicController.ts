import type { RequestHandler } from 'express';
import { contentService } from '../services/contentService.js';
import { createContactMessage } from '../services/contactService.js';
import type { contactMessageSchema } from '../validations/schemas.js';
import type { z } from 'zod';

export const getAttractions: RequestHandler = async (_request, response) => {
  response.json({ data: await contentService.attractions() });
};

export const getEvents: RequestHandler = async (_request, response) => {
  response.json({ data: await contentService.events() });
};

export const getFestivals: RequestHandler = async (_request, response) =>
  response.json(await contentService.festivals());
export const getGallery: RequestHandler = async (_request, response) =>
  response.json(await contentService.gallery());
export const getProjects: RequestHandler = async (_request, response) =>
  response.json(await contentService.projects());
export const getServices: RequestHandler = async (_request, response) =>
  response.json(await contentService.services());
export const getTestimonials: RequestHandler = async (_request, response) =>
  response.json(await contentService.testimonials());

export const postContactMessage: RequestHandler = async (request, response) => {
  const result = await createContactMessage(request.body as z.infer<typeof contactMessageSchema>);
  response.status(201).json(result);
};

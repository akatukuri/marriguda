import type { RequestHandler } from 'express';
import { contentService } from '../services/contentService.js';
import type { createAttractionSchema, createEventSchema } from '../validations/schemas.js';
import type { z } from 'zod';

export const postAttraction: RequestHandler = async (request, response) => {
  const result = await contentService.createAttraction(
    request.body as z.infer<typeof createAttractionSchema>,
  );
  response.status(201).json({ data: result });
};

export const postEvent: RequestHandler = async (request, response) => {
  const result = await contentService.createEvent(
    request.body as z.infer<typeof createEventSchema>,
  );
  response.status(201).json({ data: result });
};

import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';
import { HttpError } from '../utils/HttpError.js';

export function validateBody(schema: ZodType): RequestHandler {
  return (request, _response, next) => {
    const parsed = schema.safeParse(request.body);
    if (!parsed.success) {
      next(new HttpError(400, 'Request validation failed.', 'VALIDATION_ERROR'));
      return;
    }
    request.body = parsed.data as never;
    next();
  };
}

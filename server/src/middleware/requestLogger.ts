import { randomUUID } from 'node:crypto';
import type { RequestHandler } from 'express';
import { logger } from '../configs/logger.js';

export const requestLogger: RequestHandler = (request, response, next) => {
  const requestId = randomUUID();
  const startedAt = performance.now();
  request.requestId = requestId;
  response.setHeader('X-Request-ID', requestId);
  response.on('finish', () => {
    logger.info(
      {
        requestId,
        method: request.method,
        path: request.path,
        statusCode: response.statusCode,
        durationMs: Math.round(performance.now() - startedAt),
      },
      'HTTP request completed',
    );
  });
  next();
};

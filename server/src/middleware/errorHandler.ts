import type { ErrorRequestHandler } from 'express';
import { logger } from '../configs/logger.js';
import { HttpError } from '../utils/HttpError.js';

export const errorHandler: ErrorRequestHandler = (error: unknown, request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  const isMalformedJson =
    error instanceof SyntaxError &&
    'status' in error &&
    error.status === 400 &&
    'type' in error &&
    error.type === 'entity.parse.failed';
  const httpError =
    error instanceof HttpError
      ? error
      : isMalformedJson
        ? new HttpError(400, 'Invalid JSON request body.', 'INVALID_JSON')
        : null;
  if (!httpError)
    logger.error({ err: error, requestId: request.requestId }, 'Unhandled request error');

  const status = httpError?.status ?? 500;
  response.status(status).json({
    error: {
      code: httpError?.code ?? 'INTERNAL_ERROR',
      message: httpError?.message ?? 'An unexpected error occurred.',
      requestId: request.requestId,
    },
  });
};

import { randomBytes, timingSafeEqual } from 'node:crypto';
import type { RequestHandler } from 'express';
import { env, allowedOrigins } from '../configs/env.js';
import { HttpError } from '../utils/HttpError.js';

export const csrfCookieName = 'marriguda_csrf';

export const issueCsrfToken: RequestHandler = (_request, response) => {
  const token = randomBytes(32).toString('hex');
  response.cookie(csrfCookieName, token, {
    httpOnly: false,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/api/v1',
    maxAge: 2 * 60 * 60 * 1000,
  });
  response.json({ token });
};

export const csrfProtection: RequestHandler = (request, _response, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) {
    next();
    return;
  }

  const origin = request.get('origin');
  if (origin && !allowedOrigins.includes(origin)) {
    next(new HttpError(403, 'Request origin is not allowed.', 'ORIGIN_DENIED'));
    return;
  }

  const cookieToken = request.cookies?.[csrfCookieName];
  const headerToken = request.get('x-csrf-token');
  if (!cookieToken || !headerToken) {
    next(new HttpError(403, 'A valid request token is required.', 'CSRF_DENIED'));
    return;
  }
  const cookieBuffer = Buffer.from(cookieToken);
  const headerBuffer = Buffer.from(headerToken);
  if (cookieBuffer.length !== headerBuffer.length || !timingSafeEqual(cookieBuffer, headerBuffer)) {
    next(new HttpError(403, 'A valid request token is required.', 'CSRF_DENIED'));
    return;
  }
  next();
};

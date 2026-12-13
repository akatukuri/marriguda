import type { RequestHandler } from 'express';
import { env } from '../configs/env.js';
import { authCookieName } from '../middleware/authenticate.js';
import { authenticateUser, getCurrentUser } from '../services/authService.js';

const cookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  path: '/api/v1',
};

export const login: RequestHandler = async (request, response) => {
  const result = await authenticateUser(
    request.body.email as string,
    request.body.password as string,
  );
  response.cookie(authCookieName, result.token, { ...cookieOptions, maxAge: 15 * 60 * 1000 });
  response.json({ user: result.user });
};

export const logout: RequestHandler = (_request, response) => {
  response.clearCookie(authCookieName, cookieOptions);
  response.status(204).end();
};

export const me: RequestHandler = async (request, response) => {
  const userId = request.auth?.userId;
  if (!userId) {
    response
      .status(401)
      .json({ error: { code: 'UNAUTHENTICATED', message: 'Authentication is required.' } });
    return;
  }
  response.json({ user: await getCurrentUser(userId) });
};

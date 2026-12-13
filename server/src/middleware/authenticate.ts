import jwt from 'jsonwebtoken';
import type { RequestHandler } from 'express';
import { prisma } from '../configs/prisma.js';
import { env } from '../configs/env.js';
import { RoleCode } from '../generated/prisma/enums.js';
import { HttpError } from '../utils/HttpError.js';

export const authCookieName = 'marriguda_access';

export const authenticate: RequestHandler = async (request, _response, next) => {
  const token = request.cookies?.[authCookieName];
  if (!token) {
    next(new HttpError(401, 'Authentication is required.', 'UNAUTHENTICATED'));
    return;
  }

  try {
    const claims = jwt.verify(token, env.JWT_SECRET, {
      issuer: env.JWT_ISSUER,
      audience: env.JWT_AUDIENCE,
    });
    if (
      typeof claims === 'string' ||
      typeof claims.sub !== 'string' ||
      typeof claims.ver !== 'number'
    ) {
      throw new Error('Invalid token claims');
    }
    const user = await prisma.user.findUnique({
      where: { id: claims.sub },
      select: {
        id: true,
        isActive: true,
        tokenVersion: true,
        roles: { select: { role: { select: { code: true } } } },
      },
    });
    if (!user || !user.isActive || user.tokenVersion !== claims.ver) {
      throw new Error('Inactive session');
    }
    request.auth = { userId: user.id, roles: user.roles.map(({ role }) => role.code) };
    next();
  } catch {
    next(new HttpError(401, 'Authentication is required.', 'UNAUTHENTICATED'));
  }
};

export function requireRole(role: RoleCode): RequestHandler {
  return (request, _response, next) => {
    if (!request.auth?.roles.includes(role) && !request.auth?.roles.includes(RoleCode.ADMIN)) {
      next(new HttpError(403, 'You do not have permission to perform this action.', 'FORBIDDEN'));
      return;
    }
    next();
  };
}

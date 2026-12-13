import jwt from 'jsonwebtoken';
import { prisma } from '../configs/prisma.js';
import { env } from '../configs/env.js';
import { HttpError } from '../utils/HttpError.js';
import { verifyPassword } from '../utils/password.js';

const dummyPasswordHash = `scrypt$16384$8$1$${'0'.repeat(32)}$${'0'.repeat(128)}`;

export async function authenticateUser(email: string, password: string) {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { roles: { include: { role: true } } },
  });
  const passwordMatches = await verifyPassword(password, user?.passwordHash ?? dummyPasswordHash);
  if (!user || !user.isActive || !passwordMatches) {
    throw new HttpError(401, 'Email or password is incorrect.', 'INVALID_CREDENTIALS');
  }

  await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  const token = jwt.sign({ ver: user.tokenVersion }, env.JWT_SECRET, {
    subject: user.id,
    issuer: env.JWT_ISSUER,
    audience: env.JWT_AUDIENCE,
    expiresIn: '15m',
  });

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      displayName: user.displayName,
      roles: user.roles.map(({ role }) => role.code),
    },
  };
}

export async function getCurrentUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId, isActive: true },
    select: {
      id: true,
      email: true,
      displayName: true,
      roles: { select: { role: { select: { code: true } } } },
    },
  });
  if (!user) throw new HttpError(401, 'Authentication is required.', 'UNAUTHENTICATED');
  return { ...user, roles: user.roles.map(({ role }) => role.code) };
}

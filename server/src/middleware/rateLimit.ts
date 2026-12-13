import { rateLimit } from 'express-rate-limit';
import { RedisStore } from 'rate-limit-redis';
import { env } from '../configs/env.js';
import { redisClient } from '../configs/redis.js';

const createStore = (prefix: string) => {
  const client = redisClient;
  if (!client) return undefined;
  return new RedisStore({ sendCommand: (...args: string[]) => client.sendCommand(args), prefix });
};

export const apiRateLimit = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  limit: env.RATE_LIMIT_MAX,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  store: createStore('marriguda:api:'),
  message: {
    error: { code: 'RATE_LIMITED', message: 'Too many requests. Please try again later.' },
  },
});

export const loginRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  store: createStore('marriguda:login:'),
  message: {
    error: { code: 'RATE_LIMITED', message: 'Too many sign-in attempts. Please try again later.' },
  },
});

export const contactRateLimit = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  store: createStore('marriguda:contact:'),
  message: {
    error: {
      code: 'RATE_LIMITED',
      message: 'Too many messages were sent. Please try again later.',
    },
  },
});

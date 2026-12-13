import { createClient } from 'redis';
import { env } from './env.js';
import { logger } from './logger.js';

export const redisClient = env.REDIS_URL ? createClient({ url: env.REDIS_URL }) : null;
redisClient?.on('error', (error) => logger.error({ err: error }, 'Redis connection error'));

export async function connectRedis(): Promise<void> {
  if (redisClient && !redisClient.isOpen) await redisClient.connect();
}

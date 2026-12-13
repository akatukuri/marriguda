import 'dotenv/config';
import { app, apiConfig } from './app.js';
import { logger } from './configs/logger.js';
import { prisma } from './configs/prisma.js';
import { connectRedis, redisClient } from './configs/redis.js';

async function startServer(): Promise<void> {
  await connectRedis();
  const server = app.listen(apiConfig.port, '0.0.0.0', () => {
    logger.info({ port: apiConfig.port, environment: apiConfig.nodeEnv }, 'Village API listening');
  });

  const shutdown = (signal: NodeJS.Signals) => {
    logger.info({ signal }, 'Shutting down API');
    server.close((error) => {
      if (error) logger.error({ err: error }, 'HTTP server failed to close cleanly');
      void Promise.all([prisma.$disconnect(), redisClient?.quit()]).finally(() => {
        process.exitCode = error ? 1 : 0;
      });
    });
  };
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

void startServer().catch((error: unknown) => {
  logger.fatal({ err: error }, 'API startup failed');
  process.exitCode = 1;
});

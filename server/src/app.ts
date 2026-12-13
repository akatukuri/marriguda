import compression from 'compression';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env, allowedOrigins } from './configs/env.js';
import { prisma } from './configs/prisma.js';
import { csrfProtection, issueCsrfToken } from './middleware/csrf.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiRateLimit } from './middleware/rateLimit.js';
import { requestLogger } from './middleware/requestLogger.js';
import { adminRoutes } from './routes/adminRoutes.js';
import { authRoutes } from './routes/authRoutes.js';
import { publicRoutes } from './routes/publicRoutes.js';
import { HttpError } from './utils/HttpError.js';

export const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(requestLogger);
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        baseUri: ["'none'"],
        frameAncestors: ["'none'"],
        formAction: ["'self'"],
      },
    },
    crossOriginResourcePolicy: { policy: 'same-site' },
  }),
);
app.use(compression());
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new HttpError(403, 'Request origin is not allowed.', 'ORIGIN_DENIED'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'X-CSRF-Token'],
    maxAge: 600,
  }),
);
app.use(express.json({ limit: '64kb', type: 'application/json' }));
app.use(cookieParser());
app.get('/health', (_request, response) => response.json({ status: 'ok' }));
app.get('/ready', async (_request, response) => {
  await prisma.$queryRaw`SELECT 1`;
  response.json({ status: 'ready' });
});

const api = express.Router();
api.use(apiRateLimit);
api.use(csrfProtection);
api.get('/security/csrf-token', issueCsrfToken);
api.use('/auth', authRoutes);
api.use('/public', publicRoutes);
api.use('/admin', adminRoutes);
api.use((_request, response) =>
  response.status(404).json({ error: { code: 'NOT_FOUND', message: 'Resource not found.' } }),
);
app.use('/api/v1', api);
app.use(errorHandler);

export const apiConfig = { port: env.PORT, nodeEnv: env.NODE_ENV } as const;

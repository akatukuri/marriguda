import { Router } from 'express';
import { login, logout, me } from '../controllers/authController.js';
import { authenticate } from '../middleware/authenticate.js';
import { loginRateLimit } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validateBody.js';
import { loginSchema } from '../validations/schemas.js';

export const authRoutes = Router();
authRoutes.post('/login', loginRateLimit, validateBody(loginSchema), login);
authRoutes.post('/logout', authenticate, logout);
authRoutes.get('/me', authenticate, me);

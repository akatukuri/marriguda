import { Router } from 'express';
import { postAttraction, postEvent } from '../controllers/contentAdminController.js';
import { authenticate, requireRole } from '../middleware/authenticate.js';
import { validateBody } from '../middleware/validateBody.js';
import { RoleCode } from '../generated/prisma/enums.js';
import { createAttractionSchema, createEventSchema } from '../validations/schemas.js';

export const adminRoutes = Router();
adminRoutes.use(authenticate, requireRole(RoleCode.EDITOR));
adminRoutes.post('/attractions', validateBody(createAttractionSchema), postAttraction);
adminRoutes.post('/events', validateBody(createEventSchema), postEvent);

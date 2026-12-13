import { Router } from 'express';
import {
  getAttractions,
  getEvents,
  getFestivals,
  getGallery,
  getProjects,
  getServices,
  getTestimonials,
  postContactMessage,
} from '../controllers/publicController.js';
import { contactRateLimit } from '../middleware/rateLimit.js';
import { validateBody } from '../middleware/validateBody.js';
import { contactMessageSchema } from '../validations/schemas.js';

export const publicRoutes = Router();
publicRoutes.get('/attractions', getAttractions);
publicRoutes.get('/events', getEvents);
publicRoutes.get('/festivals', getFestivals);
publicRoutes.get('/gallery', getGallery);
publicRoutes.get('/projects', getProjects);
publicRoutes.get('/services', getServices);
publicRoutes.get('/testimonials', getTestimonials);
publicRoutes.post(
  '/contact-messages',
  contactRateLimit,
  validateBody(contactMessageSchema),
  postContactMessage,
);

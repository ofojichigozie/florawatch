import { Router } from 'express';
import {
  createReadingHandler,
  deleteReadingHandler,
  getReadingHandler,
  latestReadingHandler,
  listReadingsHandler,
} from '../controllers/reading.controller';
import { validate } from '../middlewares/validate.middleware';
import { requireAdminAuth } from '../middlewares/auth.middleware';
import { requireDeviceAuth } from '../middlewares/deviceAuth.middleware';
import {
  createReadingSchema,
  listReadingsSchema,
  readingIdParamSchema,
} from '../validations/reading.validation';

const router = Router();

// Device -> server (firmware posts sensor data here)
router.post('/', requireDeviceAuth, validate(createReadingSchema), createReadingHandler);

// Admin -> server (dashboard reads/deletes data here)
router.get('/', requireAdminAuth, validate(listReadingsSchema), listReadingsHandler);
router.get('/latest', requireAdminAuth, latestReadingHandler);
router.get('/:id', requireAdminAuth, validate(readingIdParamSchema), getReadingHandler);
router.delete('/:id', requireAdminAuth, validate(readingIdParamSchema), deleteReadingHandler);

export default router;

import { Router } from 'express';
import { loginHandler, meHandler } from '../controllers/auth.controller';
import { validate } from '../middlewares/validate.middleware';
import { requireAdminAuth } from '../middlewares/auth.middleware';
import { loginSchema } from '../validations/auth.validation';

const router = Router();

router.post('/login', validate(loginSchema), loginHandler);
router.get('/me', requireAdminAuth, meHandler);

export default router;

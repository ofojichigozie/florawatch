import { Router } from 'express';
import authRoutes from './auth.route';
import readingRoutes from './reading.route';

const router = Router();

router.get('/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'FloraWatch API is running' });
});

router.use('/auth', authRoutes);
router.use('/readings', readingRoutes);

export default router;

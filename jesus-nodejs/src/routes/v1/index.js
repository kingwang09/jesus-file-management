import express from 'express';
import healthRoutes from './health.routes.js';

const router = express.Router();

/**
 * API v1 routes
 */
router.use('/health', healthRoutes);

// Add more route modules here
// router.use('/users', userRoutes);
// router.use('/auth', authRoutes);

export default router;

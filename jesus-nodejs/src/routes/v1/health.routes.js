import express from 'express';
import { healthCheck, readinessCheck } from '../../controllers/health.controller.js';

const router = express.Router();

/**
 * @route   GET /api/v1/health
 * @desc    Health check endpoint
 * @access  Public
 */
router.get('/', healthCheck);

/**
 * @route   GET /api/v1/health/ready
 * @desc    Readiness check endpoint
 * @access  Public
 */
router.get('/ready', readinessCheck);

export default router;

import { sendSuccess } from '../utils/response.js';
import asyncHandler from '../utils/asyncHandler.js';

/**
 * Health check controller
 * Returns application health status
 */
export const healthCheck = asyncHandler(async (_req, res) => {
  const healthData = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    memory: {
      used: Math.round((process.memoryUsage().heapUsed / 1024 / 1024) * 100) / 100,
      total: Math.round((process.memoryUsage().heapTotal / 1024 / 1024) * 100) / 100,
      unit: 'MB',
    },
  };

  sendSuccess(res, 200, 'Application is running', healthData);
});

/**
 * Readiness check controller
 * Returns whether the application is ready to serve requests
 */
export const readinessCheck = asyncHandler(async (_req, res) => {
  // Add checks for database, cache, external services, etc.
  const isReady = true; // Replace with actual checks

  if (isReady) {
    sendSuccess(res, 200, 'Application is ready', { ready: true });
  } else {
    res.status(503).json({
      success: false,
      message: 'Application is not ready',
      ready: false,
    });
  }
});

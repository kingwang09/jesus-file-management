import express from 'express';
import v1Routes from './v1/index.js';

const router = express.Router();

/**
 * Root API routes
 */
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Jesus Node.js API',
    version: '1.0.0',
    endpoints: {
      v1: '/api/v1',
      health: '/api/v1/health',
    },
  });
});

// API versioning
router.use('/v1', v1Routes);

// Add more versions here if needed
// router.use('/v2', v2Routes);

export default router;

import dotenv from 'dotenv';
import app from './src/app.js';
import config from './src/config/index.js';

// Load environment variables
dotenv.config();

const { logger, port } = config;

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  logger.error('UNCAUGHT EXCEPTION! Shutting down...');
  logger.error({ message: err.message, stack: err.stack });
  process.exit(1);
});

// Start server
const server = app.listen(port, () => {
  logger.info(`Server running in ${config.env} mode on port ${port}`);
  logger.info(`API available at http://localhost:${port}/api`);
  logger.info(`Health check at http://localhost:${port}/api/v1/health`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('UNHANDLED REJECTION! Shutting down...');
  logger.error({ message: err.message, stack: err.stack });
  server.close(() => {
    process.exit(1);
  });
});

// Graceful shutdown
const gracefulShutdown = (signal) => {
  logger.info(`${signal} received. Closing HTTP server gracefully...`);
  server.close(() => {
    logger.info('HTTP server closed');
    // Close database connections here
    // db.close();
    process.exit(0);
  });

  // Force shutdown after 30 seconds
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 30000);
};

// Handle shutdown signals
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

export default server;

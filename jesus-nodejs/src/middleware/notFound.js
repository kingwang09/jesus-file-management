import AppError from '../utils/AppError.js';

/**
 * 404 Not Found middleware
 * Handles requests to non-existent routes
 */
const notFound = (req, res, next) => {
  const message = `Route ${req.originalUrl} not found`;
  next(new AppError(message, 404));
};

export default notFound;

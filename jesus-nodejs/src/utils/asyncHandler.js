/**
 * Wrapper function to catch async errors in route handlers
 * Eliminates the need for try-catch blocks in every async route
 *
 * @param {Function} fn - Async route handler function
 * @returns {Function} Express middleware function
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;

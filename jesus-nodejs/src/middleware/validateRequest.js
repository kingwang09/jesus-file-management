import AppError from '../utils/AppError.js';

/**
 * Request validation middleware factory
 * Creates middleware that validates requests against a Joi schema
 *
 * @param {Object} schema - Joi validation schema
 * @returns {Function} Express middleware function
 */
const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errors = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      return next(new AppError('Validation failed', 400));
    }

    next();
  };
};

export default validateRequest;

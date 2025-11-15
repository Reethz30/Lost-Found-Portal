const { body, validationResult } = require('express-validator');

// Validation rules for creating/updating items
const validateItem = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ min: 3, max: 100 }).withMessage('Title must be between 3 and 100 characters'),
  
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ min: 10, max: 500 }).withMessage('Description must be between 10 and 500 characters'),
  
  body('contact')
    .trim()
    .notEmpty().withMessage('Contact information is required')
    .isLength({ min: 5, max: 100 }).withMessage('Contact must be between 5 and 100 characters'),
  
  body('type')
    .trim()
    .notEmpty().withMessage('Type is required')
    .isIn(['lost', 'found']).withMessage('Type must be either "lost" or "found"')
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }
  next();
};

module.exports = {
  validateItem,
  handleValidationErrors
};


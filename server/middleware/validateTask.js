/**
 * Purpose: Middleware for validating incoming task data.
 * 
 * Why validate on the server?
 * Never trust the client (frontend). Even if the React app has form validation, 
 * a malicious user could bypass it and send a bad request directly to our API using Postman or Curl.
 * We use express-validator to cleanly define rules for our data before it hits the controller.
 */

import { body, validationResult } from 'express-validator';

// This is an array of middleware functions that will run sequentially.
export const validateTask = [
  // 1. Define the rules
  body('title')
    .notEmpty()
    .withMessage('Title is required')
    .isString()
    .withMessage('Title must be a string')
    .isLength({ max: 100 })
    .withMessage('Title cannot exceed 100 characters'),
  
  body('description')
    .optional({ nullable: true, checkFalsy: true })
    .isString()
    .withMessage('Description must be a string')
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),

  body('status')
    .optional({ nullable: true, checkFalsy: true })
    .isIn(['pending', 'in-progress', 'completed'])
    .withMessage('Status must be pending, in-progress, or completed'),

  body('priority')
    .optional({ nullable: true, checkFalsy: true })
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priority must be low, medium, or high'),

  body('dueDate')
    .optional({ nullable: true, checkFalsy: true })
    // ISO8601 is a standard date format (e.g., 2024-01-01T00:00:00.000Z)
    .isISO8601()
    .withMessage('Due date must be a valid date'),

  // 2. Check the results of the rules
  (req, res, next) => {
    // validationResult grabs all errors from the rules above
    const errors = validationResult(req);
    
    if (!errors.isEmpty()) {
      // If there are errors, immediately return a 400 Bad Request response 
      // instead of hitting our database.
      // We map the errors to a clean array of error messages.
      return res.status(400).json({ 
        message: 'Validation Error', 
        errors: errors.array().map(err => err.msg) 
      });
    }
    
    // If no errors, pass control to the next middleware (which will be our controller function)
    next();
  },
];

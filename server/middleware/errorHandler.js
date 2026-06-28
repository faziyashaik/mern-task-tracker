/**
 * Purpose: Centralized Error Handling Middleware.
 * 
 * Why centralize error handling?
 * Without this, we would have to write try/catch blocks in EVERY single controller function,
 * and manually format the res.status().json() response every time. This leads to massive code duplication.
 * By centralizing it, controllers can simply throw an error or pass it to next(error), 
 * and this middleware will catch it, log it, and format a consistent JSON response for the frontend.
 */

const errorHandler = (err, req, res, next) => {
  // If the status code hasn't been explicitly set before reaching here, default to 500 (Internal Server Error)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Log the error stack trace to the server console for debugging, 
  // but ONLY if we are not in production (to avoid leaking sensitive app structure details to logs).
  if (process.env.NODE_ENV !== 'production') {
    console.error(err.stack);
  }

  // Send a consistent JSON response to the client
  res.status(statusCode).json({
    message: err.message || 'Server Error',
    // We only send the stack trace in development mode so the frontend developer can see what broke
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

export default errorHandler;

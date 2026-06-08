/**
 * Express Error Handling Middleware
 *
 * In Express, if a function takes exactly 4 parameters: (err, req, res, next),
 * Express recognizes it as an "Error Handling Middleware".
 *
 * Whenever an error is thrown in any route (or passed to next(err)), Express
 * skips all normal middlewares and jumps straight to this error handler.
 */
export const errorHandler = (err, req, res, next) => {
  // 💡 BUG FIX: Changed res.statusCode to err.statusCode
  // res.statusCode is the HTTP status of the response object, which defaults to 200 (OK).
  // err.statusCode is the custom status code set by our ApiError class (e.g. 401 for Unauthorized).
  // If there is no statusCode on the error object, we fall back to 500 (Internal Server Error).
  const statusCode = err.statusCode || 500;

  // Send the response back to the client with the proper HTTP status code and message
  res.status(statusCode).json({
    success: false,
    message: err.message || "Server Error",
    // Optional: you can also include err.errors if you have multiple validation errors
    errors: err.errors || [],
  });
};

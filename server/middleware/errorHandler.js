export function errorHandler(err, req, res, next) {
  console.error('API Error:', err.message);

  const status = err.status || 500;
  const message = status === 500
    ? "We couldn't retrieve jobs right now. Please try again."
    : err.message || 'An unexpected error occurred.';

  res.status(status).json({
    success: false,
    message
  });
}


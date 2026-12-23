// Shared middleware: unmatched-route 404 + central error handler (4 args, last).
function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;
  if (status === 500) console.error("[500]", err);
  res.status(status).json({ success: false, message: err.message || "Internal server error" });
}

module.exports = { notFound, errorHandler };

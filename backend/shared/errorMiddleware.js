const errorMiddleware = (err, req, res, next) => {
  console.error(`[${process.env.SERVICE_NAME || "service"}]`, err.message);
  const status =
    err.statusCode || (res.statusCode >= 400 && res.statusCode < 600 ? res.statusCode : 500);
  res.status(status).json({
    message: err.message || "Internal server error",
    service: process.env.SERVICE_NAME,
  });
};

module.exports = errorMiddleware;

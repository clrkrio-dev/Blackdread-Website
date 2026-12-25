export default function errorHandler(err, req, res, _next) {
  console.error(err);

  if (err.code === "P2002") {
    return res.status(409).json({
      success: false,
      message: "A record with this unique value already exists.",
    });
  }

  if (err.code === "P2025") {
    return res.status(404).json({
      success: false,
      message: "Requested record was not found.",
    });
  }

  if (err.name === "ZodError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors: err.issues,
    });
  }

  const status = err.statusCode || err.status || 500;
  const message = status < 500 ? err.message : "Internal server error.";

  res.status(status).json({
    success: false,
    message,
  });
}
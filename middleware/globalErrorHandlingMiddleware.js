const globalErrorHandlingMiddleware = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  //? DEVELOPMENT
  if (process.env.NODE_ENV === "development") {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
      name: err.name,
      code: err.code,
      isOperational: err.isOperational ?? false,
      stack: err.stack,
    });
  }

  //? PRODUCTION
  if (process.env.NODE_ENV === "production") {
    //? Operational, trusted error
    if (err.isOperational) {
      return res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
      });
    }

    //? Programming or unknown error
    console.error("💥 ERROR:", err);

    return res.status(500).json({
      status: "error",
      message: "Something went wrong",
    });
  }
};

export default globalErrorHandlingMiddleware;

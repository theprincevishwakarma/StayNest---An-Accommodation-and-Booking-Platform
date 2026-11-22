const ExpressError = require("../utils/ExpressError");

// Page Not Found
exports.notFound = (req, res, next) =>
  next(new ExpressError(404, "Page Not Found!"));

// Error Handler middleware
exports.handler = (err, req, res, next) => {
  console.log(err);
  if (res.headersSent) return next(err);
  const isCast = err.name === "CastError";
  const statusCode = isCast ? 404 : err.statusCode || 500;
  const message = isCast
    ? "Page Not Found!"
    : err.message || "Some Error Occurred!";
  res.status(statusCode).render("error", { message });
};

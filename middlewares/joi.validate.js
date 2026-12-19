const ExpressError = require("../utils/ExpressError");
const { deleteImage } = require("../integrations/image");

const {
  listingSchema,
  reviewSchema,
  userSchema,
  bookingSchema,
} = require("../validators/index");

const validator = (schema) => async (req, res, next) => {
  let { error } = schema.validate(req.body);
  if (error) {
    if (req.file) await deleteImage(req.file.filename);
    const errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  }
  next();
};

// Validate Listing Middleware
exports.validateListing = validator(listingSchema);

// Validate Review Middleware
exports.validateReview = validator(reviewSchema);

// Validate User Middleware
exports.validateUser = validator(userSchema);

// Validate Booking Middleware
exports.validateBooking = validator(bookingSchema);

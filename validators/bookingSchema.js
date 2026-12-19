const joi = require("joi");
const { MAX_GUESTS } = require("../config/constants");

const todayIST = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); // YYYY-MM-DD

const day = joi
  .string()
  .pattern(/^\d{4}-\d{2}-\d{2}$/)
  .custom((v, helpers) =>
    isNaN(new Date(v)) ? helpers.message("Invalid date") : v,
  );

exports.bookingSchema = joi.object({
  checkIn: day
    .custom((v, helpers) =>
      v < todayIST() ? helpers.message("Check-in cannot be in the past") : v,
    )
    .required(),
  checkOut: day
    .custom((v, helpers) =>
      v <= helpers.state.ancestors[0].checkIn
        ? helpers.message("Check-out must be after check-in")
        : v,
    )
    .required(),
  guests: joi.number().integer().min(1).max(MAX_GUESTS).required(),
});

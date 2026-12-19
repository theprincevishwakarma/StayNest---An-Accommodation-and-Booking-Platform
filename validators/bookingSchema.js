const joi = require("joi");
const { MAX_GUESTS } = require("../config/constants");

exports.bookingSchema = joi.object({
  booking: joi
    .object({
      checkIn: joi.date().iso().min("now").required(),
      checkOut: joi.date().iso().greater(joi.ref("checkIn")).required(),
      guests: joi.number().integer().min(1).max(MAX_GUESTS).required(),
    })
    .required(),
});

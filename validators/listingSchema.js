const Joi = require("joi");
const { CATEGORIES } = require("../config/constants");

exports.listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
    category: Joi.string()
      .valid(...CATEGORIES)
      .required(),
  }).required(),
});

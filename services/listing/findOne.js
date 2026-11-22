const listingRepo = require("../../repositories/listing.repository");
const ExpressError = require("../../utils/ExpressError");

module.exports = async (id) => {
  const listing = await listingRepo.findById(id);
  if (!listing)
    throw new ExpressError(404, "StayNest you requested for doesn't exists!");
  return listing;
};

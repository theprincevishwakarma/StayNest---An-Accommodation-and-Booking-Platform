const listingRepo = require("../../repositories/listing.repository");
const bookingRepo = require("../../repositories/booking.repository");
const ExpressError = require("../../utils/ExpressError");

module.exports = async (id, user) => {
  const listing = await listingRepo.findFull(id);
  if (!listing)
    throw new ExpressError(404, "StayNest you requested for doesn't exists!");
  const isBooked = user
    ? await bookingRepo.existsForGuest(listing._id, user._id)
    : false;
  return { listing, isBooked };
};

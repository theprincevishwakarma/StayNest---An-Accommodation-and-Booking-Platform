const Booking = require("../models/booking");

exports.existsForGuest = async (listingId, guestId) =>
  !!(await Booking.exists({ listingId, guestId }));
exports.findByGuest = (guestId) =>
  Booking.find({ guestId }).populate("listingId");

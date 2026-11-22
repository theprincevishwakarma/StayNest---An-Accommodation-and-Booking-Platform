const bookingRepo = require("../repositories/booking.repository");
exports.getGuestBooking = async (guestId) =>
  await bookingRepo.findByGuest(guestId);

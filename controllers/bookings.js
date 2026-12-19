const listingService = require("../services/listing");
const bookingService = require("../services/booking.services");
const { lowQuality } = require("../helpers/image");

exports.renderBookingPage = async (req, res) => {
  const listing = await listingService.findOne(req.params.id);
  res.render("./bookings/index", {
    listing,
    originalImageUrl: lowQuality(listing.image.url),
    showSearch: false,
    key: process.env.RAZORPAY_KEY_ID,
  });
};

exports.renderAllBookingStays = async (req, res) => {
  const bookings = await bookingService.getGuestBooking(req.user._id);
  if (!bookings.length) {
    req.flash("success", "Reserve Some Stays!");
    return res.redirect("/listings");
  }
  return res.render("./bookings/show", { bookings });
};

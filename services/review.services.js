const reviewRepo = require("../repositories/review.repository");
const listingRepo = require("../repositories/listing.repository");
const ExpressError = require("../utils/ExpressError");

exports.add = async ({ listingId, data, authorId }) => {
  const listing = await listingRepo.findById(listingId);
  if (!listing) throw new ExpressError(404, "StayNest not found!");
  const review = await reviewRepo.create({ ...data, author: author });
  await listingRepo.addReview(listingId, review._id);
};

exports.remove = async (listingId, reviewId) => {
  await listingRepo.removeReview(listingId, reviewId);
  await reviewRepo.deleteById(reviewId);
};

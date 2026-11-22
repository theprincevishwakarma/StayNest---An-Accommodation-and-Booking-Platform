const reviewService = require("../services/review.services");

exports.createReview = async (req, res, next) => {
  const { id } = req.params;
  await reviewService.add({
    listingId: id,
    data: req.body.review,
    authorId: req.user._id,
  });
  req.flash("success", "New Review Created!");
  res.redirect(`/listings/${req.params.id}`);
};

exports.destroyReview = async (req, res) => {
  const { id, reviewId } = req.params;
  await reviewService.remove(id, reviewId);
  req.flash("success", "Review Deleted!");
  res.redirect(`/listings/${id}`);
};

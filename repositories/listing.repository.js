const Listing = require("../models/listing");

exports.findAll = (filter) => Listing.find(filter);
exports.findById = (id) => Listing.findById(id);
exports.findFull = (id) =>
  Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
exports.findByOwner = (ownerId) => Listing.find({ owner: ownerId });
exports.countByOwner = (ownerId) => Listing.countDocuments({ owner: ownerId });
exports.findForSitemap = () => Listing.find({}, "_id updatedAt");
exports.create = (data) => Listing.create(data);
exports.deleteById = (id) => Listing.findByIdAndDelete(id);
exports.addReview = (id, reviewId) =>
  Listing.findByIdAndUpdate(id, { $push: { reviews: reviewId } });
exports.removeReview = (id, reviewId) =>
  Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

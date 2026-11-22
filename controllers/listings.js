const listingService = require("../services/listing");
const { listingSeo } = require("../helpers/seo");
const { lowQuality } = require("../helpers/image");

exports.index = async (req, res) => {
  const allListings = await listingService.list(req.query);
  res.render("listings/index", {
    allListings,
    search: req.query.search?.trim() || "",
    seoTitle: "Explore Stays & Hotels | StayNest",
    seoDescription:
      "Explore amazing stays, hotels, villas and unique accommodations. Find your perfect stay with StayNest.",
  });
};

exports.renderNewForm = (req, res) => {
  res.render("./listings/new", { showSearch: false });
};

exports.showListing = async (req, res) => {
  const { listing, isBooked } = await listingService.details(
    req.params.id,
    req.user,
  );
  res.render("listings/show", {
    listing,
    booking: isBooked,
    ...listingSeo(listing),
  });
};

exports.createListing = async (req, res) => {
  await listingService.create({
    data: req.body.listing,
    file: req.file,
    ownerId: req.user._id,
  });
  req.flash("success", "New StayNest Created!");
  res.redirect("/listings");
};

exports.renderEditForm = async (req, res) => {
  const listing = await listingService.findOne(req.params.id);
  res.render("./listings/edit", {
    listing,
    originalImageUrl: lowQuality(listing.image.url),
    showSearch: false,
  });
};

exports.updateListing = async (req, res) => {
  const { id } = req.params;
  await listingService.update({ id, data: req.body.listing, file: req.file });
  req.flash("success", "StayNest Updated!");
  res.redirect(`/listings/${id}`);
};

exports.destroyListing = async (req, res) => {
  await listingService.remove(req.params.id);
  req.flash("success", "StayNest Deleted!");
  res.redirect(`/${req.user.username}/listings`);
};

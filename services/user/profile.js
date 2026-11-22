const userRepo = require("../../repositories/user.repository");
const listingRepo = require("../../repositories/listing.repository");
const ExpressError = require("../../utils/ExpressError");
const listing = require("../listing");

exports.getStats = async (userId) => ({
  listingCount: await listingRepo.countByOwner(userId),
});

exports.getListings = (userId) => listingRepo.findByOwner(userId);

exports.updateProfile = async (userId, data) => {
  if (await userRepo.usernameTaken(data.username, userId)) {
    throw new ExpressError(409, "Username already exists!");
  }
  const user = await userRepo.findById(userId);
  user.set({
    ...data,
    name: { firstName: data.name.firstName, lastName: data.name.lastName },
  });
  return await user.save();
};

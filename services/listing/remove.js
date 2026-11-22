const listingRepo = require("../../repositories/listing.repository");

module.exports = (id) => listingRepo.deleteById(id);

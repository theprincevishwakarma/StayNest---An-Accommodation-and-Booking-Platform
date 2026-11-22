const listingRepo = require("../../repositories/listing.repository");
const { buildFilter } = require("../../helpers/listingFilter");

module.exports = (query) => listingRepo.findAll(buildFilter(query));

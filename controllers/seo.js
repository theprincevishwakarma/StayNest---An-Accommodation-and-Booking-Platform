const listingRepo = require("../repositories/listing.repository");
const { buildSitemap } = require("../helpers/sitemap");

module.exports = async (req, res) => {
  const listings = await listingRepo.findForSitemap();
  res
    .type("application/xml")
    .set("Cache-Control", "public, max-age=300")
    .send(buildSitemap(listings));
};

const listingRepo = require("../repositories/listing.repository");
const { buildSitemap } = require("../helpers/sitemap");

module.exports.renderSitemap = async (req, res) => {
  const listings = await listingRepo.findForSitemap();
  res
    .set({
      "Content-Type": "application/xml: charset=utf-8",
      "Cache-Control": "public, max-age=300",
    })
    .send(buildSitemap(listings));
};

const escapeXml = require("../utils/escapeXml");
const { BASE_URL } = require("../config/constants");

const STATIC = ["/", "/listings", "/staynest/privacy", "/staynest/terms"];

const tag = (path, lastmod) =>
  `<url><loc>${escapeXml(BASE_URL + path)}</loc>${lastmod ? `<lastmod>${new Date(lastmod).toISOString()}</lastmod>` : ""}</url>`;

exports.buildSitemap = (listings) => {
  const urls = [
    ...STATIC.map((p) => tag(p)),
    ...listings.map((l) => tag(`/listings/${l._id}`, l.updatedAt)),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
};

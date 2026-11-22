const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const ExpressError = require("../utils/ExpressError");

const client = mbxGeocoding({ accessToken: process.env.MAP_TOKEN });

exports.getGeometry = async (query) => {
  const res = await client.forwardGeocode({ query, limit: 1 }).send();
  const feature = res.body.features[0];
  if (!feature) throw new ExpressError(400, "Location not found!");
  return feature.geometry;
};

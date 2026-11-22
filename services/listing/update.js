const findOne = require("./findOne");
const { getGeometry } = require("../../integrations/geocode");
const { deleteImage } = require("../../integrations/image");

module.exports = async ({ id, data, file }) => {
  const listing = await findOne(id);
  const oldFilename = listing.image.filename;
  try {
    if (listing.location !== data.location)
      listing.geometry = await getGeometry(data.location);
    Object.assign(listing, data);
    if (file) listing.image = { url: file.url, filename: file.filename };
    await listing.save();
  } catch (e) {
    if (file) await deleteImage(file.filename);
    throw e;
  }
  if (file) await deleteImage(oldFilename);
};

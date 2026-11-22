const listingRepo = require("../../repositories/listing.repository");
const { getGeometry } = require("../../integrations/geocode");
const { deleteImage } = require("../../integrations/image");
const ExpressError = require("../../utils/ExpressError");

module.exports = async ({ data, file, ownerId }) => {
  if (!file) throw new ExpressError(400, "Image is required!");
  const { url, filename } = file;
  try {
    const geometry = await getGeometry(data.location);
    return await listingRepo.create({
      ...data,
      owner: ownerId,
      image: { url, filename },
      geometry,
    });
  } catch (e) {
    await deleteImage(filename);
    throw e;
  }
};

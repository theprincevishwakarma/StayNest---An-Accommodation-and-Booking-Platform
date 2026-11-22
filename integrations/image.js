const { cloudinary } = require("../config/cloudConfig");

exports.deleteImage = (filename) =>
  filename ? cloudinary.uploader.destroy(filename) : null;

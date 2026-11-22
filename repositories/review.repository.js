const Review = require("../models/review");

exports.findById = (id) => Review.findById(id);
exports.create = (data) => Review.create(data);
exports.deleteById = (id) => Review.findByIdAndDelete(id);

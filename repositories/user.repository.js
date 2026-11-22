const User = require("../models/user");

exports.findById = (id) => User.findById(id);
exports.register = (data, password) => User.register(new User(data), password);
exports.usernameTaken = (username, excludeId) =>
  User.exists({ username, _id: { $ne: excludeId } });
exports.deleteById = (id) => User.findByIdAndDelete(id);

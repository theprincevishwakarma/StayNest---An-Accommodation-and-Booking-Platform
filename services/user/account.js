const userRepo = require("../../repositories/user.repository");

exports.register = (data, password) => userRepo.register(data, password);
exports.deleteAccount = (userId) => userRepo.deleteById(userId);

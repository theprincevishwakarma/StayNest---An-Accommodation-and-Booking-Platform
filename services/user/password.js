const ExpressError = require("../../utils/ExpressError");

exports.changePassword = async (user, oldPassword, newPassword, confirm) => {
  if (newPassword !== confirm)
    throw new ExpressError(400, "Confirm password does not match!");
  try {
    await user.changePassword(oldPassword, newPassword);
  } catch {
    throw new ExpressError(400, "Old password is incorrect!");
  }
};

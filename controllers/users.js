const userService = require("../services/user");

exports.renderUserProfile = async (req, res) => {
  const stats = await userService.getStats(req.user._id);
  res.render("./users/profile", { ...stats, showSearch: false });
};

exports.destroyUser = async (req, res, next) => {
  const id = req.user._id;
  req.logout(async (err) => {
    if (err) return next(err);
    await userService.deleteAccount(id);
    res.redirect("/listings");
  });
};

exports.renderEditForm = (req, res, next) => res.render("./users/edit");

exports.updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateProfile(req.user._id, req.body.user);
    req.login(user, (err) => {
      if (err) return next(err);
      req.flash("success", "Information updated successfully!");
      res.redirect(`/${user.username}`);
    });
  } catch (e) {
    if (e.statusCode !== 409) throw e;
    req.flash("error", e.message);
    res.redirect(`/${req.user.username}/edit`);
  }
};

exports.renderChangePasswordForm = (req, res) =>
  res.render("./users/newpassword", { showSearch: false });

exports.updatePassword = async (req, res) => {
  let { oldpassword, newpassword, newpasswordconfirm } = req.body;
  try {
    await userService.changePassword(
      req.user,
      oldpassword,
      newpassword,
      newpasswordconfirm,
    );

    req.flash("success", "Password changed successfully!");
    res.redirect(`/${req.user.username}`);
  } catch (err) {
    if (e.statusCode !== 400) throw e;
    req.flash("error", e.message);
    res.redirect(`/${req.user.username}/newpassword`);
  }
};

exports.renderAllListings = async (req, res) => {
  const listings = await userService.getListings(req.user._id);
  if (!listings.length) {
    req.flash("success", "Create Your StayNest!");
    return res.redirect("/listings/new");
  }
  res.render("./users/listings", { listings, showSearch: false });
};

const { BASE_URL } = require("../config/constants");

module.exports = (req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  // SEO: Canonical URL
  res.locals.canonicalUrl = `${BASE_URL}${req.path}`;
  next();
};

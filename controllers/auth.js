const userService = require("../services/user");

exports.renderSignupForm = (req, res) => {
  res.render("./auth/signup", { showSearch: false });
};

exports.signup = async (req, res, next) => {
  const { password, ...data } = req.body.user;
  try {
    const user = await userService.register(data, password);
    req.login(user, (err) => {
      if (err) return next(err);
      req.flash("success", "Welcome to StayNest!");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/auth/signup");
  }
};

exports.renderLoginForm = (req, res) => {
  res.render("./auth/login", { showSearch: false });
};

exports.login = (req, res) => {
  req.flash("success", "Welcome back to StayNest!");
  res.redirect(res.locals.redirectUrl || "/listings");
};

exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.flash("success", "You are logged out!");
    res.redirect("/listings");
  });
};

if (process.env.NODE_ENV != "production") require("dotenv").config();

const express = require("express");
const app = express();

const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const flash = require("connect-flash");

const connectDB = require("./config/db");
const passport = require("./config/passport");
const { notFound, handler } = require("./middlewares/errors");
const sessionMw = require("./config/session");
const localsMw = require("./middlewares/locals");
const routes = require("./routes");

for (const [name, v] of Object.entries({
  sessionMw,
  localsMw,
  routes,
  notFound,
  handler,
})) {
  console.log("CHECK", name, typeof v);
}

connectDB();

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.use(sessionMw);
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
app.use(localsMw);

app.get("/favicon.ico", (req, res) => res.status(204).end());
app.use("/", routes);

// Page Not Found
app.all("*splat", notFound);

// Error Handler middleware
app.use(handler);

app.listen(process.env.PORT, () => {
  console.log("server is listening");
});

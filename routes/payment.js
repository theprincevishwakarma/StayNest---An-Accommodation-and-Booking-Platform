const express = require("express");
const router = express.Router();
const { validateBooking } = require("../middlewares");

router.post("/:id", validateBooking, (req, res) => {
  res.send(req.body);
});

module.exports = router;

const express = require("express");
const router = express.Router();
const { validateBooking } = require("../middlewares");

const paymentController = require("../controllers/payment.js");

router.post("/verify", paymentController.verifyPayment);
router.post(
  "/create-order/:id",
  validateBooking,
  paymentController.createOrder,
);

module.exports = router;

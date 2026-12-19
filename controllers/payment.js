const crypto = require("crypto");
const Listing = require("../models/listing");
const razorpayInstance = require("../config/razorpayConfig");

exports.createOrder = async (req, res) => {
  try {
    const TAX = 0.18;
    const MAX_GUESTS = 16;

    const { checkIn, checkOut } = req.body;
    const guests = Number(req.body.guests);

    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ error: "Listing not found" });

    const nights = Math.round(
      (new Date(checkOut) - new Date(checkIn)) / 86400000,
    );

    if (
      !Number.isInteger(guests) ||
      guests < 1 ||
      guests > MAX_GUESTS ||
      !Number.isFinite(nights) ||
      nights < 1
    ) {
      return res.status(400).json({ error: "Invalid booking details" });
    }

    const subtotal = nights * Number(listing.price) * guests;
    const total = Math.round(subtotal * (1 + TAX) * 100) / 100;

    const order = await razorpayInstance.orders.create({
      amount: Math.round(total * 100), // whole paise
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    });

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.error?.description || err.message });
  }
};

exports.verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    req.body;

  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  if (expected !== razorpay_signature) {
    return res.status(400).json({ error: "Invalid signature" });
  }

  // Save the booking here. Recalculate nights and total from the listing again,
  // don't trust the values sent by the browser.
  res.json({ success: true });
};

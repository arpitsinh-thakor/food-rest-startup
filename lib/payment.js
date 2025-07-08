const Razorpay = require('razorpay');

var razorpayInstance  = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  key_secret: process.env.NEXT_PUBLIC_RAZORPAY_KEY_SECRET,
});
module.exports = razorpayInstance ;
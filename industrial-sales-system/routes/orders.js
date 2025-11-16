const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  const { products, totalPrice } = req.body;
  const order = new Order({
    user: req.user.id,
    products,
    totalPrice,
  });
  await order.save();
  res.json(order);
});

module.exports = router;
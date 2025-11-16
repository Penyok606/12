const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const Product = require('../models/Product');
const Order = require('../models/Order');

router.get('/orders', [auth, admin], async (req, res) => {
  const orders = await Order.find().populate('user').populate('products.product');
  res.json(orders);
});

router.post('/products', [auth, admin], async (req, res) => {
  const { name, description, price, category, stock } = req.body;
  const product = new Product({ name, description, price, category, stock });
  await product.save();
  res.json(product);
});

module.exports = router;
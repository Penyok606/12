const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

router.get('/', async (req, res) => {
  const products = await Product.find().populate('category');
  res.json(products);
});

router.post('/', async (req, res) => {
  const { name, description, price, category, stock } = req.body;
  const product = new Product({ name, description, price, category, stock });
  await product.save();
  res.json(product);
});

module.exports = router;
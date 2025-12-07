const express = require('express');
const router = express.Router();

// In-memory product store (for demo/dev)
let products = [
  { id: 1, name: 'Sample Product A', price: 9.99, description: 'A sample product' },
  { id: 2, name: 'Sample Product B', price: 19.99, description: 'Another sample product' }
];
let nextId = 3;

// GET /api/products - list
router.get('/', (req, res) => {
  res.json(products);
});

// GET /api/products/:id
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// POST /api/products
router.post('/', (req, res) => {
  const { name, price, description } = req.body;
  if (!name || price == null) return res.status(400).json({ error: 'name and price required' });
  const newProduct = { id: nextId++, name, price, description: description || '' };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  const { name, price, description } = req.body;
  if (name != null) product.name = name;
  if (price != null) product.price = price;
  if (description != null) product.description = description;
  res.json(product);
});

// DELETE /api/products/:id
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const before = products.length;
  products = products.filter(p => p.id !== id);
  const after = products.length;
  if (before === after) return res.status(404).json({ error: 'Product not found' });
  res.status(204).end();
});

module.exports = router;

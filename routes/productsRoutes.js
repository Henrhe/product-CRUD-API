const express = require('express');
const router = express.Router();
const { createProduct, validateProduct } = require('../models/productSchema');

// browser memory storage
let products = [];
let nextId = 1;

// CREATE
router.post('/', (req, res) => {
  console.log('POST /products → body:', req.body);        

  const error = validateProduct(req.body);
  if (error) {
    console.log('POST /products → validation error:', error);
    return res.status(400).json({ error });         
  }

  const newProduct = createProduct(req.body, nextId++);
  products.push(newProduct);

  console.log('POST /products → created:', newProduct);
  res.status(201).json(newProduct);        
});

// GET ALL
router.get('/', (req, res) => {
  console.log('GET /products', products.length); 

  res.json(products);                        
});

// GET BY ID
router.get('/:id', (req, res) => {
  console.log('GET /products/:id', req.params.id);

  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) {
    console.log('GET /products/:id → not found');
    return res.status(404).json({ error: 'Product not found' });
  }

  console.log('GET /products/:id → found:', product);
  res.json(product);                                 
});

// UPDATE
router.put('/:id', (req, res) => {
  console.log('PUT /products/:id', req.params.id, 'body:', req.body); 

  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) {
    console.log('PUT /products/:id → not found');
    return res.status(404).json({ error: 'Product not found' });
  }

  const { name, price, description, quantity } = req.body;
  if (name !== undefined) product.name = name;
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description;
  if (quantity !== undefined) product.quantity = quantity;

  console.log('PUT /products/:id', product);
  res.json(product);
});

// DELETE
router.delete('/:id', (req, res) => {
  console.log('DELETE /products/:id', req.params.id);

  const index = products.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) {
    console.log('DELETE /products/:id → not found');
    return res.status(404).json({ error: 'Product not found' });
  }

  const [removed] = products.splice(index, 1);
  console.log('DELETE /products/:id → removed:', removed);
  res.json({ message: 'Product deleted', deleted: removed }); 
});

module.exports = router;
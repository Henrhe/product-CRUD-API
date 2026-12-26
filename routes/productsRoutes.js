let products = []; //we assign product to an empty list
let nextId = 1; 
const express = require('express'); 
const router = express.Router(); 
// CREATE - Add a new product 
router.post('/', (req, res) => { 
const { name, price, description, quantity } = req.body; 
if (!name || price === undefined) { 
return res.status(400).json({ error: "name and price are required" }); 
} 
const newProduct = { 
id: nextId++, 
name, 
price, 
    description: description || "", 
    quantity: quantity || 1 
  }; 
 
  products.push(newProduct); 
  res.status(201).json(newProduct); 
}); 
 
// GET ALL - Get all products 
router.get('/', (req, res) => { 
  res.json(products); 
}); 
 
// GET BY ID - Get one product 
router.get('/:id', (req, res) => { 
  const product = products.find(p => p.id === Number(req.params.id)); 
  if (!product) return res.status(404).json({ error: "Product not found" }); 
  res.json(product); 
}); 
 
// UPDATE - Update a product 
router.put('/:id', (req, res) => { 
  const product = products.find(p => p.id === Number(req.params.id)); 
  if (!product) return res.status(404).json({ error: "Product not found" }); 
 
  const { name, price, description, quantity } = req.body; 
  if (name !== undefined) product.name = name; 
  if (price !== undefined) product.price = price; 
  if (description !== undefined) product.description = description; 
  if (quantity !== undefined) product.quantity = quantity; 
 
  res.json(product); 
}); 
 
// DELETE - Delete a product 
router.delete('/:id', (req, res) => { 
  const index = products.findIndex(p => p.id === Number(req.params.id)); 
  if (index === -1) return res.status(404).json({ error: "Product not found" }); 
 
  products.splice(index, 1); 
  res.json({ message: "Product deleted" }); 
}); 
 
module.exports = router; 
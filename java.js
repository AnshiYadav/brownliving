const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// Hardcoded product list
const products = [
  { id: 1, name: 'Bottle', price: 250 },
  { id: 2, name: 'Bag', price: 500 },
  { id: 3, name: 'Notebook', price: 150 }
];

// GET /products - returns all products
app.get('/products', (req, res) => {
  res.json(products);
});

// POST /cart - accepts product ID and quantity, returns total price
app.post('/cart', (req, res) => {
  const { productId, quantity } = req.body;

  if (!productId || !quantity) {
    return res.status(400).json({ error: 'productId and quantity are required' });
  }

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const totalPrice = product.price * quantity;
  res.json({ productId, quantity, totalPrice });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

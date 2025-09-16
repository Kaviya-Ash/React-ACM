const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Serve static files from the frontend
app.use(express.static(path.join(__dirname, '../')));

// In-memory storage (in a real app, use a database)
let orders = [];
let reviews = [];

// API Routes

// Get all orders
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Create a new order
app.post('/api/orders', (req, res) => {
  const orderData = req.body;
  const newOrder = {
    id: Date.now(),
    ...orderData,
    date: new Date().toISOString(),
    status: 'pending'
  };
  
  orders.push(newOrder);
  res.json({ success: true, orderId: newOrder.id });
});

// Get all reviews
app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});

// Create a new review
app.post('/api/reviews', (req, res) => {
  const reviewData = req.body;
  const newReview = {
    id: Date.now(),
    ...reviewData,
    date: new Date().toISOString()
  };
  
  reviews.push(newReview);
  res.json(newReview);
});

// Serve the main page for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} in your browser`);
});
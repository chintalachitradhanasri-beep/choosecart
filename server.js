// ChooseCart Backend Server — Node.js + Express
// Install: npm install express bcryptjs jsonwebtoken cors helmet express-rate-limit dotenv

require('dotenv').config();
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'changeme_in_production_very_long_secret';

// ====== MIDDLEWARE ======
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: 'Too many auth attempts' });
app.use('/api/', limiter);
app.use('/api/auth/', authLimiter);

// Serve frontend
app.use(express.static(path.join(__dirname, '.')));

// ====== IN-MEMORY DATABASE (Replace with MongoDB/PostgreSQL in production) ======
const db = {
  users: [],
  orders: [],
  payments: []
};

// ====== AUTH MIDDLEWARE ======
function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// ====== AUTH ROUTES ======

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password || !phone || !address)
      return res.status(400).json({ error: 'All fields required' });

    if (password.length < 8)
      return res.status(400).json({ error: 'Password must be at least 8 characters' });

    if (db.users.find(u => u.email === email))
      return res.status(409).json({ error: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 12);

    const user = {
      id: 'user_' + Date.now(),
      name,
      email,
      phone,
      address,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    db.users.push(user);

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '30d' });

    res.status(201).json({
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = db.users.find(u => u.email === email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '30d' });

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get profile
app.get('/api/auth/me', auth, (req, res) => {
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ id: user.id, name: user.name, email: user.email, phone: user.phone, address: user.address });
});

// ====== ORDER ROUTES ======

// Create order
app.post('/api/orders', auth, (req, res) => {
  try {
    const { items, deliverySlot, deliveryAddress, notes, paymentMethod } = req.body;

    if (!items || !deliverySlot || !deliveryAddress)
      return res.status(400).json({ error: 'Missing required fields' });

    const total = Object.values(items).reduce((sum, item) => sum + (item.product.price * item.qty), 0);
    const deliveryFee = total >= 25 ? 0 : 2.99;

    const order = {
      id: 'CC' + Date.now(),
      userId: req.user.id,
      items,
      deliverySlot,
      deliveryAddress,
      notes,
      paymentMethod,
      subtotal: total,
      deliveryFee,
      total: total + deliveryFee,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    db.orders.push(order);
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user orders
app.get('/api/orders', auth, (req, res) => {
  const userOrders = db.orders.filter(o => o.userId === req.user.id).reverse();
  res.json(userOrders);
});

// ====== PAYMENT ROUTES ======
// NOTE: In production, integrate Stripe. Never handle raw card numbers server-side.

// Create PayPal order (placeholder — replace with PayPal SDK)
app.post('/api/payments/paypal/create', auth, (req, res) => {
  const { amount } = req.body;
  // In production: use @paypal/checkout-server-sdk to create order
  // Return PayPal order ID to frontend
  res.json({
    orderId: 'PAYPAL_ORDER_' + Date.now(),
    approvalUrl: 'https://www.paypal.com/checkoutnow?token=...' // Real PayPal URL
  });
});

// Capture PayPal payment
app.post('/api/payments/paypal/capture', auth, (req, res) => {
  const { paypalOrderId, choosecartOrderId } = req.body;
  // In production: capture the PayPal order via SDK
  const payment = {
    id: 'pay_' + Date.now(),
    userId: req.user.id,
    orderId: choosecartOrderId,
    paypalOrderId,
    status: 'completed',
    createdAt: new Date().toISOString()
  };
  db.payments.push(payment);
  res.json({ success: true, payment });
});

// Create Stripe payment intent (placeholder — replace with Stripe SDK)
app.post('/api/payments/stripe/create-intent', auth, async (req, res) => {
  const { amount } = req.body;
  // In production:
  // const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
  // const intent = await stripe.paymentIntents.create({ amount: Math.round(amount * 100), currency: 'gbp' });
  // res.json({ clientSecret: intent.client_secret });
  res.json({ clientSecret: 'pi_test_placeholder_replace_with_stripe' });
});

// ====== HEALTH CHECK ======
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ====== CATCH-ALL (SPA routing) ======
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ ChooseCart server running on http://localhost:${PORT}`);
});

module.exports = app;

const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const router = express.Router();

// Mock admin user (trong production, sẽ query từ database)
const ADMIN_USER = {
  id: '1',
  username: process.env.ADMIN_USERNAME || 'admin',
  password: process.env.ADMIN_PASSWORD || 'admin123', // plain text để demo, trong production hash này
  email: 'admin@n8n.local',
  role: 'admin'
};

const USER = {
  id: '2',
  username: 'user',
  password: 'user123',
  email: 'user@n8n.local',
  role: 'user'
};

// Login endpoint
router.post('/login', (req, res) => {
  const { username, password, email } = req.body;

  if ((!username && !email) || !password) {
    return res.status(400).json({ error: 'Username or email and password required' });
  }

  // Verify credentials
  if ((username === ADMIN_USER.username || email === ADMIN_USER.email)  && password === ADMIN_USER.password ) {
    // Generate JWT token
    const token = jwt.sign(
      { 
        id: ADMIN_USER.id, 
        username: ADMIN_USER.username, 
        role: ADMIN_USER.role,
        email: ADMIN_USER.email 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    return res.json({
      message: 'Login successful',
      token,
      user: {
        id: ADMIN_USER.id,
        username: ADMIN_USER.username,
        email: ADMIN_USER.email,
        role: ADMIN_USER.role
      }
    });
  }

  res.status(401).json({ error: 'Invalid credentials' });
});

// Verify token endpoint
router.post('/verify', (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: 'Token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.json({ valid: true, user: decoded });
  } catch (err) {
    res.status(401).json({ valid: false, error: 'Invalid token' });
  }
});

// Refresh token endpoint
router.post('/refresh', (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: 'Token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const newToken = jwt.sign(
      { 
        id: decoded.id, 
        username: decoded.username, 
        role: decoded.role,
        email: decoded.email
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({ token: newToken });
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
});

module.exports = router;

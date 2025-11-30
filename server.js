require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const transactionRoutes = require('./routes/transactions');
const serverRoutes = require('./routes/servers');
const accountRoutes = require('./routes/accounts');
const packageRoutes = require('./routes/packages');
const dashboardRoutes = require('./routes/dashboard');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const { authenticateToken } = require('./middleware/auth');

const app = express();

// Middleware
const corsOrigins = process.env.CORS_ORIGIN 
  ? process.env.CORS_ORIGIN.split(',').map(origin => origin.trim())
  : ['*'];

app.use(cors({ origin: corsOrigins }));
app.use(morgan('combined'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Public Routes
app.use('/api/auth', authRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'API Server is running', timestamp: new Date() });
});

// Protected Routes (require authentication)
app.use('/api/transactions', authenticateToken, transactionRoutes);
app.use('/api/servers', authenticateToken, serverRoutes);
app.use('/api/accounts', authenticateToken, accountRoutes);
app.use('/api/packages', authenticateToken, packageRoutes);
app.use('/api/dashboard', authenticateToken, dashboardRoutes);

// Error Handlers
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 API Server running on port ${PORT}`);
  console.log(`🔐 JWT Secret configured`);
  console.log(`🌐 CORS enabled for: ${process.env.CORS_ORIGIN}`);
});

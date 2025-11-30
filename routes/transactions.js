const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// Mock database
const mockTransactions = [
  { id: 'TXN001', userName: 'Nguyễn Văn A', email: 'nguyena@example.com', amount: 5000000, status: 'completed', method: 'credit_card', package: 'Premium', date: '2025-11-25' },
  { id: 'TXN002', userName: 'Trần Thị B', email: 'tranb@example.com', amount: 2500000, status: 'completed', method: 'bank_transfer', package: 'Basic', date: '2025-11-24' },
  { id: 'TXN003', userName: 'Lê Văn C', email: 'levc@example.com', amount: 10000000, status: 'pending', method: 'crypto', package: 'Enterprise', date: '2025-11-23' },
  { id: 'TXN004', userName: 'Phạm Thị D', email: 'phamd@example.com', amount: 1500000, status: 'failed', method: 'paypal', package: 'Free', date: '2025-11-22' },
  { id: 'TXN005', userName: 'Hoàng Văn E', email: 'hoange@example.com', amount: 7500000, status: 'completed', method: 'credit_card', package: 'Premium', date: '2025-11-21' },
];

// GET all transactions with pagination
router.get('/', (req, res) => {

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const status = req.query.status;

  let filtered = mockTransactions;
  if (status) {
    filtered = filtered.filter(t => t.status === status);
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = filtered.slice(startIndex, endIndex);
  console.log(paginatedData);
  res.json({
    data: paginatedData,
    pagination: {
      page,
      limit,
      total: filtered.length,
      pages: Math.ceil(filtered.length / limit)
    }
  });
});

// GET single transaction
router.get('/:id', (req, res) => {
  const transaction = mockTransactions.find(t => t.id === req.params.id);
  if (!transaction) {
    return res.status(404).json({ error: 'Transaction not found' });
  }
  res.json(transaction);
});

// POST create transaction
router.post('/', (req, res) => {
  const { userName, email, amount, status, method, package: pkg } = req.body;

  if (!userName || !email || !amount) {
    return res.status(400).json({ error: 'Required fields: userName, email, amount' });
  }

  const newTransaction = {
    id: 'TXN' + uuidv4().substring(0, 6).toUpperCase(),
    userName,
    email,
    amount,
    status: status || 'pending',
    method: method || 'credit_card',
    package: pkg || 'Basic',
    date: new Date().toISOString().split('T')[0]
  };

  mockTransactions.push(newTransaction);
  res.status(201).json(newTransaction);
});

// PATCH update transaction
router.patch('/:id', (req, res) => {
  const transaction = mockTransactions.find(t => t.id === req.params.id);
  if (!transaction) {
    return res.status(404).json({ error: 'Transaction not found' });
  }

  Object.assign(transaction, req.body);
  res.json(transaction);
});

// DELETE transaction
router.delete('/:id', (req, res) => {
  const index = mockTransactions.findIndex(t => t.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Transaction not found' });
  }

  const deleted = mockTransactions.splice(index, 1);
  res.json({ message: 'Transaction deleted', data: deleted[0] });
});

module.exports = router;

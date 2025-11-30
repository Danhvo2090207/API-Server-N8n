const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// Mock database
const mockAccounts = [
  { id: 'ACC001', name: 'Nguyễn Văn A', email: 'nguyena@example.com', phone: '0901234567', package: 'Premium', server: 'SRV001', status: 'active', expireDate: '2026-02-15', daysLeft: 78, workflows: 45, executions: 2340, totalSpent: 15000000 },
  { id: 'ACC002', name: 'Trần Thị B', email: 'tranb@example.com', phone: '0912345678', package: 'Basic', server: 'SRV002', status: 'active', expireDate: '2025-12-30', daysLeft: 31, workflows: 12, executions: 560, totalSpent: 3000000 },
  { id: 'ACC003', name: 'Lê Văn C', email: 'levc@example.com', phone: '0923456789', package: 'Enterprise', server: 'SRV003', status: 'active', expireDate: '2026-05-10', daysLeft: 163, workflows: 120, executions: 8900, totalSpent: 50000000 },
  { id: 'ACC004', name: 'Phạm Thị D', email: 'phamd@example.com', phone: '0934567890', package: 'Free', server: 'SRV001', status: 'suspended', expireDate: '2025-11-15', daysLeft: -14, workflows: 2, executions: 45, totalSpent: 0 },
  { id: 'ACC005', name: 'Hoàng Văn E', email: 'hoange@example.com', phone: '0945678901', package: 'Premium', server: 'SRV002', status: 'active', expireDate: '2025-12-10', daysLeft: 11, workflows: 35, executions: 1200, totalSpent: 10000000 },
];

// GET all accounts with pagination
router.get('/', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const status = req.query.status;

  let filtered = mockAccounts;
  if (status) {
    filtered = filtered.filter(a => a.status === status);
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedData = filtered.slice(startIndex, endIndex);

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

// GET single account
router.get('/:id', (req, res) => {
  const account = mockAccounts.find(a => a.id === req.params.id);
  if (!account) {
    return res.status(404).json({ error: 'Account not found' });
  }
  res.json(account);
});

// GET account transactions
router.get('/:id/transactions', (req, res) => {
  const account = mockAccounts.find(a => a.id === req.params.id);
  if (!account) {
    return res.status(404).json({ error: 'Account not found' });
  }

  res.json({
    accountId: account.id,
    accountName: account.name,
    totalTransactions: account.executions,
    totalSpent: account.totalSpent
  });
});

// POST create account
router.post('/', (req, res) => {
  const { name, email, phone, package: pkg, server, status } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: 'Required fields: name, email' });
  }

  const expireDate = new Date();
  expireDate.setDate(expireDate.getDate() + 30); // Default 30 days

  const newAccount = {
    id: 'ACC' + uuidv4().substring(0, 6).toUpperCase(),
    name,
    email,
    phone: phone || '',
    package: pkg || 'Free',
    server: server || 'SRV001',
    status: status || 'active',
    expireDate: expireDate.toISOString().split('T')[0],
    daysLeft: 30,
    workflows: 0,
    executions: 0,
    totalSpent: 0
  };

  mockAccounts.push(newAccount);
  res.status(201).json(newAccount);
});

// PATCH update account
router.patch('/:id', (req, res) => {
  const account = mockAccounts.find(a => a.id === req.params.id);
  if (!account) {
    return res.status(404).json({ error: 'Account not found' });
  }

  Object.assign(account, req.body);
  res.json(account);
});

// DELETE account
router.delete('/:id', (req, res) => {
  const index = mockAccounts.findIndex(a => a.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Account not found' });
  }

  const deleted = mockAccounts.splice(index, 1);
  res.json({ message: 'Account deleted', data: deleted[0] });
});

module.exports = router;

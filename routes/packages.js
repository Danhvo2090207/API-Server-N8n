const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// Mock database
const mockPackages = [
  {
    id: 'PKG001',
    name: 'Free',
    price: 0,
    workflowsLimit: 5,
    executionsLimit: 100,
    storageLimit: '1GB',
    supportLevel: 'community',
    features: ['Basic workflows', 'Community support', '1 user'],
    status: 'active',
    userCount: 5420,
    monthlyRevenue: 0,
    createdAt: '2025-01-01'
  },
  {
    id: 'PKG002',
    name: 'Basic',
    price: 29,
    workflowsLimit: 50,
    executionsLimit: 5000,
    storageLimit: '10GB',
    supportLevel: 'basic',
    features: ['50 workflows', 'Email support', '5 users', '10GB storage'],
    status: 'active',
    userCount: 1200,
    monthlyRevenue: 34800,
    createdAt: '2025-01-01'
  },
  {
    id: 'PKG003',
    name: 'Premium',
    price: 99,
    workflowsLimit: 500,
    executionsLimit: 100000,
    storageLimit: '100GB',
    supportLevel: 'priority',
    features: ['500 workflows', 'Priority support', '50 users', '100GB storage', 'Advanced analytics'],
    status: 'active',
    userCount: 380,
    monthlyRevenue: 37620,
    createdAt: '2025-01-01'
  },
  {
    id: 'PKG004',
    name: 'Enterprise',
    price: 299,
    workflowsLimit: 9999,
    executionsLimit: 9999999,
    storageLimit: '1TB',
    supportLevel: 'dedicated',
    features: ['Unlimited workflows', 'Dedicated support', 'Unlimited users', '1TB storage', 'API access', 'Custom integrations'],
    status: 'active',
    userCount: 85,
    monthlyRevenue: 25415,
    createdAt: '2025-01-01'
  }
];

// GET all packages
router.get('/', (req, res) => {
  res.json({
    data: mockPackages,
    count: mockPackages.length
  });
});

// GET single package
router.get('/:id', (req, res) => {
  const pkg = mockPackages.find(p => p.id === req.params.id);
  if (!pkg) {
    return res.status(404).json({ error: 'Package not found' });
  }
  res.json(pkg);
});

// POST create package
router.post('/', (req, res) => {
  const { name, price, workflowsLimit, executionsLimit, storageLimit, supportLevel, features } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: 'Required fields: name, price' });
  }

  const newPackage = {
    id: 'PKG' + uuidv4().substring(0, 6).toUpperCase(),
    name,
    price,
    workflowsLimit: workflowsLimit || 10,
    executionsLimit: executionsLimit || 1000,
    storageLimit: storageLimit || '5GB',
    supportLevel: supportLevel || 'basic',
    features: features || [],
    status: 'active',
    userCount: 0,
    monthlyRevenue: 0,
    createdAt: new Date().toISOString().split('T')[0]
  };

  mockPackages.push(newPackage);
  res.status(201).json(newPackage);
});

// PATCH update package
router.patch('/:id', (req, res) => {
  const pkg = mockPackages.find(p => p.id === req.params.id);
  if (!pkg) {
    return res.status(404).json({ error: 'Package not found' });
  }

  Object.assign(pkg, req.body);
  res.json(pkg);
});

// DELETE package
router.delete('/:id', (req, res) => {
  const index = mockPackages.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Package not found' });
  }

  const deleted = mockPackages.splice(index, 1);
  res.json({ message: 'Package deleted', data: deleted[0] });
});

module.exports = router;

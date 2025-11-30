const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// Mock database
const mockServers = [
  { id: 'SRV001', name: 'Server Hà Nội 01', ip: '192.168.1.10', location: 'Hà Nội', status: 'active', uptime: 99.9, cpu: 45, ram: 62, disk: 78, workflows: 250, users: 1500, lastUpdate: '2025-11-29 10:30:00' },
  { id: 'SRV002', name: 'Server TP HCM 01', ip: '192.168.1.20', location: 'TP HCM', status: 'active', uptime: 99.8, cpu: 38, ram: 55, disk: 65, workflows: 180, users: 1200, lastUpdate: '2025-11-29 10:28:00' },
  { id: 'SRV003', name: 'Server Đà Nẵng 01', ip: '192.168.1.30', location: 'Đà Nẵng', status: 'active', uptime: 99.7, cpu: 52, ram: 71, disk: 82, workflows: 320, users: 1800, lastUpdate: '2025-11-29 10:25:00' },
  { id: 'SRV004', name: 'Server Cần Thơ 01', ip: '192.168.1.40', location: 'Cần Thơ', status: 'offline', uptime: 95.2, cpu: 0, ram: 0, disk: 0, workflows: 0, users: 0, lastUpdate: '2025-11-28 15:10:00' },
  { id: 'SRV005', name: 'Server Backup 01', ip: '192.168.1.50', location: 'Hà Nội', status: 'active', uptime: 99.95, cpu: 28, ram: 42, disk: 55, workflows: 150, users: 900, lastUpdate: '2025-11-29 10:32:00' },
];

// GET all servers
router.get('/', (req, res) => {
  res.json({
    data: mockServers,
    count: mockServers.length
  });
});

// GET single server
router.get('/:id', (req, res) => {
  const server = mockServers.find(s => s.id === req.params.id);
  if (!server) {
    return res.status(404).json({ error: 'Server not found' });
  }
  res.json(server);
});

// POST create server
router.post('/', (req, res) => {
  const { name, ip, location } = req.body;

  if (!name || !ip || !location) {
    return res.status(400).json({ error: 'Required fields: name, ip, location' });
  }

  const newServer = {
    id: 'SRV' + uuidv4().substring(0, 6).toUpperCase(),
    name,
    ip,
    location,
    status: 'active',
    uptime: 100,
    cpu: 0,
    ram: 0,
    disk: 0,
    workflows: 0,
    users: 0,
    lastUpdate: new Date().toLocaleString('vi-VN')
  };

  mockServers.push(newServer);
  res.status(201).json(newServer);
});

// PATCH update server
router.patch('/:id', (req, res) => {
  const server = mockServers.find(s => s.id === req.params.id);
  if (!server) {
    return res.status(404).json({ error: 'Server not found' });
  }

  Object.assign(server, req.body);
  server.lastUpdate = new Date().toLocaleString('vi-VN');
  res.json(server);
});

// POST ping server (health check)
router.post('/ping/:id', (req, res) => {
  const server = mockServers.find(s => s.id === req.params.id);
  if (!server) {
    return res.status(404).json({ error: 'Server not found' });
  }

  res.json({
    serverId: server.id,
    status: server.status,
    responseTime: Math.random() * 100 + 'ms',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;

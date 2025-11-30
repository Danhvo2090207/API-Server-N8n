const express = require('express');
const router = express.Router();

// Mock dashboard data
const mockStats = {
  totalTransactions: 2847,
  completedTransactions: 2634,
  totalUsers: 5087,
  activeUsers: 4230,
  totalServers: 5,
  activeServers: 4,
  totalRevenue: 98035000,
  monthlyRevenue: 12540000,
  weeklyRevenue: 2850000
};

const mockActivityLog = [
  { id: 1, type: 'server', title: 'Server Alert', message: 'Server Đà Nẵng 01 CPU usage reached 85%', time: '10:32' },
  { id: 2, type: 'workflow', title: 'Workflow Created', message: 'New workflow deployed by Nguyễn Văn A', time: '10:15' },
  { id: 3, type: 'transaction', title: 'Payment Received', message: '₫10,000,000 payment from Lê Văn C', time: '09:45' },
  { id: 4, type: 'user', title: 'New User', message: 'Account created: hoang.van.e@example.com', time: '09:20' },
  { id: 5, type: 'server', title: 'Server Down', message: 'Server Cần Thơ 01 is offline', time: '08:50' },
  { id: 6, type: 'workflow', title: 'Workflow Updated', message: 'Workflow WF-2847 updated with new nodes', time: '08:30' }
];

const mockRevenueData = [
  { month: 'Jan', revenue: 8200000 },
  { month: 'Feb', revenue: 9100000 },
  { month: 'Mar', revenue: 8800000 },
  { month: 'Apr', revenue: 10200000 },
  { month: 'May', revenue: 11500000 },
  { month: 'Jun', revenue: 12300000 },
  { month: 'Jul', revenue: 10800000 },
  { month: 'Aug', revenue: 11200000 },
  { month: 'Sep', revenue: 13400000 },
  { month: 'Oct', revenue: 12800000 },
  { month: 'Nov', revenue: 12540000 },
  { month: 'Dec', revenue: 9500000 }
];

const mockTransactionVolume = [
  { day: 'Mon', transactions: 340 },
  { day: 'Tue', transactions: 380 },
  { day: 'Wed', transactions: 320 },
  { day: 'Thu', transactions: 410 },
  { day: 'Fri', transactions: 560 },
  { day: 'Sat', transactions: 290 },
  { day: 'Sun', transactions: 200 }
];

// GET dashboard stats
router.get('/stats', (req, res) => {
  res.json({
    stats: mockStats,
    timestamp: new Date().toISOString()
  });
});

// GET activity log
router.get('/activity', (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  res.json({
    activities: mockActivityLog.slice(0, limit),
    total: mockActivityLog.length
  });
});

// GET revenue data
router.get('/revenue', (req, res) => {
  res.json({
    data: mockRevenueData,
    total: mockRevenueData.reduce((sum, item) => sum + item.revenue, 0)
  });
});

// GET transaction volume
router.get('/volume', (req, res) => {
  res.json({
    data: mockTransactionVolume,
    total: mockTransactionVolume.reduce((sum, item) => sum + item.transactions, 0)
  });
});

module.exports = router;

# N8N Admin Dashboard - API Server

API server hoàn chỉnh cho N8N Admin Dashboard với authentication và CRUD endpoints.

## 🚀 Cài Đặt

```bash
cd api-server
npm install
```

## 📝 Cấu Hình Environment

File `.env`:
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
CORS_ORIGIN=http://localhost:5000
```

## ▶️ Chạy Server

```bash
# Development mode (với hot reload)
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại `http://localhost:3001`

## 🔐 Authentication

### 1. Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

Response:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1",
    "username": "admin",
    "email": "admin@n8n.local",
    "role": "admin"
  }
}
```

### 2. Verify Token
```bash
POST /api/auth/verify
Content-Type: application/json

{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Refresh Token
```bash
POST /api/auth/refresh
Content-Type: application/json

{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## 📡 API Endpoints

Tất cả các endpoint bên dưới cần token authentication trong header:
```
Authorization: Bearer <your_token>
```

### Dashboard
- `GET /api/dashboard/stats` - Lấy thống kê tổng quan
- `GET /api/dashboard/activity` - Lấy nhật ký hoạt động
- `GET /api/dashboard/revenue` - Lấy dữ liệu doanh thu
- `GET /api/dashboard/volume` - Lấy khối lượng giao dịch

### Transactions
- `GET /api/transactions` - Danh sách giao dịch (có phân trang)
- `GET /api/transactions/:id` - Chi tiết giao dịch
- `POST /api/transactions` - Tạo giao dịch mới
- `PATCH /api/transactions/:id` - Cập nhật giao dịch
- `DELETE /api/transactions/:id` - Xóa giao dịch

### Servers
- `GET /api/servers` - Danh sách servers
- `GET /api/servers/:id` - Chi tiết server
- `POST /api/servers` - Tạo server mới
- `PATCH /api/servers/:id` - Cập nhật server
- `POST /api/servers/ping/:id` - Health check server

### Accounts
- `GET /api/accounts` - Danh sách tài khoản (có phân trang)
- `GET /api/accounts/:id` - Chi tiết tài khoản
- `GET /api/accounts/:id/transactions` - Giao dịch của tài khoản
- `POST /api/accounts` - Tạo tài khoản mới
- `PATCH /api/accounts/:id` - Cập nhật tài khoản
- `DELETE /api/accounts/:id` - Xóa tài khoản

### Packages
- `GET /api/packages` - Danh sách gói dịch vụ
- `GET /api/packages/:id` - Chi tiết gói dịch vụ
- `POST /api/packages` - Tạo gói mới
- `PATCH /api/packages/:id` - Cập nhật gói
- `DELETE /api/packages/:id` - Xóa gói

## 📊 Ví Dụ Requests

### 1. Login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### 2. Lấy danh sách giao dịch
```bash
curl -X GET "http://localhost:3001/api/transactions?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 3. Tạo giao dịch mới
```bash
curl -X POST http://localhost:3001/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "Nguyễn Văn A",
    "email": "nguyena@example.com",
    "amount": 5000000,
    "status": "completed",
    "method": "credit_card",
    "package": "Premium"
  }'
```

### 4. Cập nhật server
```bash
curl -X PATCH http://localhost:3001/api/servers/SRV001 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "cpu": 55,
    "ram": 68,
    "disk": 80
  }'
```

## 🏗️ Cấu Trúc Project

```
api-server/
├── server.js              # Entry point
├── package.json
├── .env                   # Configuration
├── middleware/
│   ├── auth.js           # JWT authentication
│   └── errorHandler.js   # Error handling
├── routes/
│   ├── auth.js           # Authentication endpoints
│   ├── transactions.js
│   ├── servers.js
│   ├── accounts.js
│   ├── packages.js
│   └── dashboard.js
└── README.md
```

## 🔄 Kết Nối với Frontend

### Cấu hình `.env` trong React project:
```env
REACT_APP_API_BASE_URL=http://localhost:3001/api
REACT_APP_API_TIMEOUT=30000
```

### Sử dụng API service:
```javascript
import apiService from './services/apiService';

// Login
const response = await fetch('http://localhost:3001/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username: 'admin', password: 'admin123' })
});

// Lấy transactions
const transactions = await fetch('http://localhost:3001/api/transactions', {
  headers: { 'Authorization': `Bearer ${token}` }
});
```

## 📋 Middleware & Features

- ✅ JWT Authentication
- ✅ CORS Support
- ✅ Request logging (Morgan)
- ✅ Error handling
- ✅ Request validation
- ✅ Mock database

## 🚀 Production Deployment

1. Update `.env` với JWT_SECRET an toàn
2. Change ADMIN_PASSWORD
3. Setup database thực (MySQL, PostgreSQL)
4. Enable HTTPS
5. Configure rate limiting
6. Setup monitoring & logging
7. Deploy trên server (Heroku, AWS, DigitalOcean, etc.)

## 📞 Troubleshooting

### CORS Error
- Kiểm tra CORS_ORIGIN trong .env
- Đảm bảo React app đang chạy trên CORS_ORIGIN

### Token Not Working
- Verify JWT_SECRET match giữa login và protected routes
- Check token expiration

### Port Already in Use
```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3001   # Windows
```

---

**Created**: 2025-11-29  
**API Version**: 1.0.0

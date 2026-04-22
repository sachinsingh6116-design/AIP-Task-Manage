# 🚀 Complete Setup & Deployment Guide

## Table of Contents
1. [Local Development Setup](#local-development-setup)
2. [Database Configuration](#database-configuration)
3. [Running the Application](#running-the-application)
4. [Testing](#testing)
5. [Troubleshooting](#troubleshooting)
6. [Production Deployment](#production-deployment)

---

## 🔧 Local Development Setup

### Step 1: Clone/Download Project

```bash
# Navigate to project directory
cd root
```

### Step 2: Backend Setup

```bash
# Go to server directory
cd server

# Install dependencies
npm install

# Create .env file from template
copy .env.example .env

# Edit .env with your configuration
```

**Edit `.server/.env`:**
```
MONGODB_URI=mongodb://localhost:27017/task_manager
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### Step 3: Frontend Setup

```bash
# Go to client directory
cd ../client

# Install dependencies
npm install

# Frontend uses proxy, so no .env needed initially
# Optional: Create .env for specific API URLs
```

---

## 💾 Database Configuration

### Option 1: Local MongoDB

**Windows:**
```bash
# Download from: https://www.mongodb.com/try/download/community
# Install MongoDB Community Server
# MongoDB runs on localhost:27017 by default

# Start MongoDB (if not running as service)
mongod
```

**Verify Connection:**
```bash
mongo
> show dbs
> exit()
```

### Option 2: MongoDB Atlas (Cloud)

1. **Create Account**: https://www.mongodb.com/cloud/atlas
2. **Create Cluster**: Free tier available
3. **Get Connection String**:
   - Click "Connect"
   - Choose "Connect Your Application"
   - Copy connection string

4. **Update `.env`:**
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/task_manager?retryWrites=true&w=majority
```

**Connection String Format:**
```
mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/DATABASE_NAME?retryWrites=true&w=majority
```

---

## ▶️ Running the Application

### Terminal Setup (Windows)

**Option A: Using PowerShell (Recommended)**

```powershell
# Terminal 1: Start MongoDB (if local)
mongod

# Terminal 2: Start Backend
cd server
npm run dev

# Terminal 3: Start Frontend
cd client
npm start
```

**Option B: Using Command Prompt**

```cmd
# Command Prompt 1
cd server
npm run dev

# Command Prompt 2 (new window)
cd client
npm start
```

### Verification

✓ Backend console should show:
```
🚀 Server is running on http://localhost:5000
📡 Socket.io is running
✓ MongoDB Connected: localhost
```

✓ Frontend should automatically open at:
```
http://localhost:3000
```

---

## 🧪 Testing the Application

### User Registration & Login

1. **Register User**:
   - Click "Register here" link
   - Fill in: Username, Email, Password
   - Click "Register"
   - ✓ Auto-redirects to dashboard

2. **Login**:
   - Use registered credentials
   - ✓ Auto-redirects to dashboard

### Task Management

```bash
# Create Task
1. Click "+ Add Task"
2. Fill Title, Description, Status
3. Click "Create Task"
4. ✓ Task appears instantly

# Update Task
1. Click "✏️ Edit" on task
2. Modify title/description
3. Change status if needed
4. Click "💾 Save"
5. ✓ Task updates live

# Delete Task
1. Click "🗑️ Delete" on task
2. Confirm deletion
3. ✓ Task removed instantly

# Filter Tasks
1. Use sidebar filters
2. Click "Pending", "In Progress", "Completed"
3. ✓ List filters in real-time
```

### Real-Time Testing

**Test across multiple browsers:**

```bash
# Browser 1: http://localhost:3000
1. Login with user account
2. Keep dashboard open

# Browser 2: http://localhost:3000 (new window)
3. Login with SAME user account
4. Keep dashboard open

# Browser 1: Create new task
5. Task appears in Browser 1

# Watch Browser 2:
6. ✓ Task appears instantly in Browser 2 (no refresh!)

# Browser 2: Edit task status to "Completed"
7. Status changes in Browser 2

# Watch Browser 1:
8. ✓ Status updates instantly in Browser 1 (Socket.io!)
```

### Test Different Scenarios

```bash
# Test 1: Multiple Users
1. Browser 1: Login as User A
2. Browser 2: Login as User B
3. User A creates task
4. User B should NOT see User A's task ✓

# Test 2: Task Persistence
1. Create a task
2. Refresh page
3. ✓ Task still exists in database

# Test 3: Real-time Sync
1. Open same user in 2 browsers
2. Delete task in Browser 1
3. ✓ Task disappears in Browser 2 immediately

# Test 4: Status Updates
1. Change task status in Browser 1
2. ✓ Status updates instantly in Browser 2
```

---

## 🐛 Troubleshooting

### Issue: "Cannot connect to MongoDB"

**Solution:**
```bash
# Check if MongoDB is running
# Windows: Check Services or run mongod

# If local MongoDB not running:
mongod

# Check connection string in .env
MONGODB_URI=mongodb://localhost:27017/task_manager

# Verify mongosh connection:
mongosh "mongodb://localhost:27017/task_manager"
```

### Issue: "Port 5000 already in use"

**Solution:**
```bash
# Option 1: Kill process on port 5000
# PowerShell (as Admin):
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process

# Option 2: Change port in .env
PORT=5001
# Also update client .env:
REACT_APP_API_URL=http://localhost:5001/api
REACT_APP_SOCKET_URL=http://localhost:5001
```

### Issue: "Port 3000 already in use"

**Solution:**
```bash
# Kill process on port 3000:
# PowerShell (as Admin):
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process

# Or change port:
# In client directory, set environment variable:
set PORT=3001 && npm start
```

### Issue: "CORS error" or "Cannot fetch from API"

**Solution:**
```bash
# Check backend .env CORS settings:
CLIENT_URL=http://localhost:3000

# Check frontend .env proxy setting:
# If not using proxy, set API URL:
REACT_APP_API_URL=http://localhost:5000/api

# Ensure backend is running before starting frontend
```

### Issue: "Socket.io connection failed"

**Solution:**
```bash
# Check backend server is running
# Verify CLIENT_URL in backend .env:
CLIENT_URL=http://localhost:3000

# Check Socket.io service in server.js
# Verify socket event listeners are connected
```

### Issue: "Token is not valid" or "Not authorized"

**Solution:**
```bash
# Clear localStorage and login again:
# Browser console:
localStorage.clear()

# Reload page and login

# Check JWT_SECRET in backend .env matches everywhere

# Check token expiration (default 30 days)
```

### Issue: Real-time updates not working

**Solution:**
```bash
# Check browser console for Socket.io errors
# Verify Socket.io is connected in browser DevTools

# Restart backend:
npm run dev

# Clear browser cache and reload

# Check if user is in correct Socket.io room
```

---

## 🌐 Production Deployment

### Backend Deployment (Heroku/Render)

#### Using Heroku:

1. **Install Heroku CLI**
```bash
# Download: https://devcenter.heroku.com/articles/heroku-cli
```

2. **Create Heroku App**
```bash
heroku login
heroku create your-task-manager-api
```

3. **Add Environment Variables**
```bash
heroku config:set MONGODB_URI=mongodb+srv://...
heroku config:set JWT_SECRET=your_production_secret
heroku config:set CLIENT_URL=https://your-frontend-url.com
heroku config:set NODE_ENV=production
```

4. **Deploy**
```bash
cd server
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

5. **Verify**
```bash
heroku logs --tail
# Check logs for "Server is running"
```

#### Using Render:

1. **Create Account**: https://render.com
2. **Connect GitHub Repository**
3. **Create Web Service**
4. **Set Environment Variables** in dashboard
5. **Deploy** (auto-deploys from GitHub)

---

### Frontend Deployment (Vercel/Netlify)

#### Using Vercel (Recommended for React):

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
cd client
vercel
# Follow prompts
```

3. **Set Environment Variables** in Vercel dashboard:
```
REACT_APP_API_URL=https://your-api.herokuapp.com/api
REACT_APP_SOCKET_URL=https://your-api.herokuapp.com
```

#### Using Netlify:

1. **Build Project**
```bash
cd client
npm run build
```

2. **Deploy**
```bash
# Via CLI or drag-and-drop build folder on Netlify
# Set environment variables in Site Settings
```

---

### Database: MongoDB Atlas

Already configured in production connection string.

**Steps:**
1. **Create MongoDB Atlas Account**
2. **Create Cluster** (Free tier available)
3. **Add IP to Whitelist** (or allow all: 0.0.0.0/0)
4. **Create Database User** with password
5. **Get Connection String** and use in backend

---

## 🔒 Production Checklist

- [ ] Change JWT_SECRET to strong random string
- [ ] Update CLIENT_URL to production frontend URL
- [ ] Use MongoDB Atlas (not local) in production
- [ ] Enable HTTPS on frontend and backend
- [ ] Set NODE_ENV=production
- [ ] Add security headers to Express
- [ ] Enable rate limiting
- [ ] Set up error logging (Sentry, etc.)
- [ ] Test all features on production
- [ ] Set up monitoring and alerts
- [ ] Regular database backups

---

## 📊 Performance Optimization (Production)

### Backend:
- Enable compression: `app.use(compression())`
- Add caching: Redis for session storage
- Use connection pooling for MongoDB
- Add pagination to task queries

### Frontend:
- Enable code splitting
- Lazy load components
- Minimize bundle size
- Enable service workers for PWA
- Use CDN for static assets

---

## 🔄 CI/CD Pipeline (Optional)

### GitHub Actions Workflow:

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: cd server && npm install && npm test
      - run: git push heroku main

  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: cd client && npm install && npm run build
      - run: npm run deploy
```

---

## 📞 Common Deployment Issues

### Issue: Build fails on Heroku

**Solution:**
```bash
# Ensure package.json has correct scripts
# Check NODE_ENV is set correctly
# Verify all dependencies are in package.json (not global)
```

### Issue: Frontend can't reach backend API

**Solution:**
```bash
# Update REACT_APP_API_URL to production backend URL
# Ensure CORS is enabled on backend
# Verify backend is deployed and running
```

### Issue: Socket.io won't connect on production

**Solution:**
```bash
# Ensure Socket.io port matches backend
# Check HTTPS/WSS protocol
# Verify CLIENT_URL matches frontend domain
# Check Nginx/reverse proxy configuration
```

---

## 🎯 Quick Start Command Summary

### Local Development (3 Terminals)

```bash
# Terminal 1: Database
mongod

# Terminal 2: Backend
cd server
npm install
npm run dev

# Terminal 3: Frontend
cd client
npm install
npm start
```

### Production Deploy

```bash
# Backend to Heroku
cd server
heroku create app-name
heroku config:set MONGODB_URI=... JWT_SECRET=...
git push heroku main

# Frontend to Vercel
cd client
vercel --prod
```

---

## 📚 Additional Resources

- [MERN Tutorial](https://www.mongodb.com/languages/mern-stack-tutorial)
- [Socket.io Documentation](https://socket.io/docs/)
- [JWT Guide](https://jwt.io/introduction)
- [MongoDB Guide](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Express Documentation](https://expressjs.com/)

---

**You're all set! Happy coding! 🎉**

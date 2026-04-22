# 🚀 Deployment Checklist & Guide

## Pre-Deployment Verification (Local)

### ✅ Backend Testing
- [ ] Run `npm install` successfully
- [ ] Create `.env` file with all variables
- [ ] `npm run dev` starts without errors
- [ ] Check console: "Server is running on http://localhost:5000"
- [ ] Check console: "Socket.io is running"
- [ ] Check console: "MongoDB Connected"
- [ ] Test `/api/health` endpoint returns OK

### ✅ Frontend Testing
- [ ] Run `npm install` successfully
- [ ] `npm start` opens browser at localhost:3000
- [ ] App loads without errors
- [ ] Can register new user
- [ ] Can login
- [ ] Can create task
- [ ] Can edit task
- [ ] Can delete task
- [ ] Real-time updates work (2 browser tabs)

### ✅ Code Quality
- [ ] No `console.log()` debug statements
- [ ] No TODO/FIXME comments left
- [ ] No hardcoded values (use .env)
- [ ] All error handling in place
- [ ] No unused imports/variables
- [ ] Consistent code style

---

## Backend Deployment (Heroku/Render)

### Step 1: Prepare Backend

```bash
cd server

# Remove any console.log statements
# Remove node_modules if large
rm -rf node_modules

# Ensure .gitignore exists with node_modules

# Double-check .env.example has all variables
cat .env.example
```

### Step 2: Create Production .env

Create `.env` in server folder with:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task_manager
JWT_SECRET=generate_random_strong_secret_here
PORT=process.env.PORT (Heroku will set this)
NODE_ENV=production
CLIENT_URL=https://your-frontend-url.com
```

### Step 3: Verify package.json

Ensure `server/package.json` has:
```json
{
  "name": "task-manager-server",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "engines": {
    "node": "16.x"
  },
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^7.0.0",
    "socket.io": "^4.5.4",
    "jsonwebtoken": "^9.0.0",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.0.3"
  }
}
```

### Step 4: Deploy to Heroku

#### Option A: Heroku CLI

```bash
# Install Heroku CLI if not done
# https://devcenter.heroku.com/articles/heroku-cli

# Login
heroku login

# Create app
heroku create your-task-manager-api

# Add MongoDB
heroku addons:create mongolab:sandbox
# Or set manually:
heroku config:set MONGODB_URI=mongodb+srv://...

# Set environment variables
heroku config:set JWT_SECRET=your_random_secret_key
heroku config:set CLIENT_URL=https://your-frontend-domain.com
heroku config:set NODE_ENV=production

# Verify variables
heroku config

# Deploy
cd server
git init
git add .
git commit -m "Initial backend deployment"
git push heroku main

# View logs
heroku logs --tail

# Get app URL
heroku apps:info -a your-task-manager-api
```

#### Option B: GitHub Integration

1. Push code to GitHub
2. Go to Heroku Dashboard
3. Create new app
4. Connect GitHub repository
5. Enable automatic deploys
6. Set environment variables in Settings
7. Deploy

### Step 5: Deploy to Render (Alternative)

```bash
# Create render.yaml in server/
```yaml
services:
  - type: web
    name: task-manager-api
    runtime: node
    plan: free
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: MONGODB_URI
        value: mongodb+srv://...
      - key: JWT_SECRET
        value: your_secret
      - key: CLIENT_URL
        value: https://your-frontend.com
      - key: NODE_ENV
        value: production
```

Then:
```bash
# Push to GitHub and connect to Render
# Render will auto-deploy
```

### Step 6: Verify Backend Deployment

```bash
# Test health endpoint
curl https://your-task-manager-api.herokuapp.com/api/health

# Should return: {"status":"OK","message":"Server is running"}

# Test CORS by accessing from frontend
# Frontend should connect successfully
```

---

## Frontend Deployment (Vercel)

### Step 1: Prepare Frontend

```bash
cd client

# Build production version
npm run build

# Verify build succeeds
# Should create 'build' folder

# Test build locally
npx serve -s build
# Should open at localhost:3000
```

### Step 2: Create Production .env

Create `client/.env.production`:
```
REACT_APP_API_URL=https://your-task-manager-api.herokuapp.com/api
REACT_APP_SOCKET_URL=https://your-task-manager-api.herokuapp.com
```

### Step 3: Deploy to Vercel

#### Option A: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd client
vercel --prod

# Follow prompts to link to account
# Vercel builds and deploys automatically
```

#### Option B: GitHub Integration

1. Push code to GitHub
2. Go to Vercel.com
3. Import GitHub repository
4. Select `client` folder as root
5. Set environment variables
6. Deploy

### Step 4: Configure Environment Variables (Vercel Dashboard)

1. Go to Project Settings → Environment Variables
2. Add:
   ```
   REACT_APP_API_URL = https://your-api.herokuapp.com/api
   REACT_APP_SOCKET_URL = https://your-api.herokuapp.com
   ```
3. Redeploy

### Step 5: Alternative Frontend Hosts

#### Netlify
```bash
npm run build
# Drag 'build' folder to Netlify
# Or connect GitHub repo
```

#### AWS S3 + CloudFront
```bash
npm run build
# Upload 'build' to S3
# Configure CloudFront
# Set environment variables
```

---

## Database Setup (MongoDB Atlas)

### Step 1: Create Atlas Account
- Go to https://www.mongodb.com/cloud/atlas
- Sign up for free account
- Create organization

### Step 2: Create Cluster
1. Click "Create Cluster"
2. Select "Free Tier"
3. Choose cloud provider & region
4. Click "Create Cluster"
5. Wait for cluster to deploy

### Step 3: Get Connection String
1. Click "Connect"
2. Choose "Connect Your Application"
3. Select Node.js driver
4. Copy connection string
5. Replace `<password>` and database name

### Step 4: Whitelist IP
1. Go to "Security" → "Network Access"
2. Click "Add IP Address"
3. For development: 0.0.0.0/0 (allow all)
4. For production: Add specific IPs only

### Step 5: Create Database User
1. Go to "Security" → "Database Access"
2. Click "Add New Database User"
3. Create username and password
4. Select appropriate permissions

### Step 6: Connection String Format
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/database_name?retryWrites=true&w=majority
```

---

## Production Checklist

### Code
- [ ] Remove all console.log statements
- [ ] Remove all TODO/FIXME comments
- [ ] No hardcoded sensitive data
- [ ] Error handling complete
- [ ] Input validation on all APIs
- [ ] Rate limiting implemented
- [ ] HTTPS enabled

### Backend
- [ ] .env has production values
- [ ] NODE_ENV=production set
- [ ] JWT_SECRET is strong (30+ chars)
- [ ] MONGODB_URI is Atlas (not local)
- [ ] CLIENT_URL is production frontend
- [ ] Logging is configured
- [ ] CORS allows only frontend domain

### Frontend
- [ ] API_URL is production backend
- [ ] Socket URL is production backend
- [ ] No debug info visible
- [ ] Error messages are user-friendly
- [ ] Loading states work properly
- [ ] All links use https://

### Database
- [ ] Using MongoDB Atlas (production)
- [ ] Backup is configured
- [ ] Indexes are created
- [ ] Connection pooling is optimized
- [ ] IP whitelist is secure

### Monitoring
- [ ] Error tracking (Sentry) set up
- [ ] Performance monitoring enabled
- [ ] Uptime monitoring configured
- [ ] Database backups automated

---

## Post-Deployment Testing

### Test Backend API
```bash
# Health check
curl https://your-api.com/api/health

# Register
curl -X POST https://your-api.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"123456"}'

# Login
curl -X POST https://your-api.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'
```

### Test Frontend
- [ ] Open https://your-frontend-url.com
- [ ] Page loads without errors
- [ ] Can register
- [ ] Can login
- [ ] Can create task
- [ ] Task appears instantly
- [ ] Can edit task
- [ ] Can delete task
- [ ] Logout works

### Test Real-Time
- [ ] Open app in 2 browser tabs
- [ ] Login in both tabs
- [ ] Create task in tab 1
- [ ] Task appears in tab 2 instantly
- [ ] Edit task in tab 2
- [ ] Task updates in tab 1 instantly
- [ ] Delete task in tab 1
- [ ] Task removed from tab 2 instantly

### Test Different Browsers
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile (iOS/Android)

---

## Environment Variables Reference

### Backend Production (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/task_manager?retryWrites=true&w=majority
JWT_SECRET=random_32_character_string_minimum_do_not_share
PORT=5000
NODE_ENV=production
CLIENT_URL=https://your-frontend-domain.com
```

### Frontend Production (.env)
```
REACT_APP_API_URL=https://your-backend-api.com/api
REACT_APP_SOCKET_URL=https://your-backend-api.com
```

---

## Troubleshooting Deployment

### Backend Issues

**"Cannot find module mongoose"**
```bash
# Backend: npm install
cd server
npm install
```

**"MongoDB connection failed"**
```bash
# Check MONGODB_URI in .env
# Verify IP whitelist on MongoDB Atlas
# Test connection string locally first
```

**"Port already in use"**
```bash
# Heroku manages port automatically
# But check logs: heroku logs --tail
```

### Frontend Issues

**"Cannot reach API"**
```bash
# Check REACT_APP_API_URL is correct
# Verify backend is running
# Check CORS is configured
```

**"Socket won't connect"**
```bash
# Ensure Socket.io port is same as API
# Check REACT_APP_SOCKET_URL is correct
# Verify client URL in backend .env
```

**"Build fails"**
```bash
# Clear node_modules: rm -rf node_modules
# npm install
# npm run build
```

---

## Scaling Considerations

### For More Users
- Add database indexes
- Enable caching (Redis)
- Use CDN for static files
- Add load balancing
- Set up monitoring
- Implement rate limiting

### For More Features
- Add authentication service
- Separate microservices
- Add message queue (RabbitMQ)
- Implement caching layer
- Add search engine (Elasticsearch)

---

## Security Hardening

### Production Checklist
- [ ] HTTPS/SSL enabled
- [ ] CORS properly configured
- [ ] Rate limiting enabled
- [ ] Input validation complete
- [ ] SQL injection prevention (using MongoDB, less issue)
- [ ] XSS protection
- [ ] CSRF tokens if needed
- [ ] Security headers added
- [ ] Sensitive data in .env
- [ ] No debug info in production

### Add to Backend (server.js)
```javascript
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

app.use(helmet()); // Security headers
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})); // Rate limiting
```

---

## Monitoring & Logging

### Sentry (Error Tracking)
```bash
npm install @sentry/node
```

```javascript
const Sentry = require('@sentry/node');
Sentry.init({ dsn: 'your-sentry-dsn' });
```

### Logging Service
```bash
npm install winston
```

### Uptime Monitoring
- UptimeRobot (free)
- Statuspage.io
- CloudFlare

---

## Continuous Deployment (CI/CD)

### GitHub Actions Example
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
      - run: cd server && npm install && npm test
      - run: git push heroku main

  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: cd client && npm install && npm run build
      - run: vercel --prod
```

---

## Domain Configuration (Optional)

### Connect Custom Domain
1. Register domain (GoDaddy, Namecheap, etc.)
2. Point nameservers to hosting provider
3. Configure DNS records
4. Set SSL certificate
5. Test with custom domain

### Heroku Custom Domain
```bash
heroku domains:add yourdomain.com
heroku domains:add www.yourdomain.com
```

---

## Final Checklist Before Going Live

- [ ] Backend deployed and running
- [ ] Frontend deployed and accessible
- [ ] Database configured and backed up
- [ ] Environment variables set correctly
- [ ] SSL/HTTPS enabled
- [ ] All tests passing
- [ ] Real-time features working
- [ ] Error monitoring set up
- [ ] Logging configured
- [ ] Backups automated
- [ ] Team notified of launch
- [ ] Documentation updated
- [ ] Monitoring configured

---

## Post-Launch

### Day 1
- [ ] Monitor logs for errors
- [ ] Check performance metrics
- [ ] Verify all features working
- [ ] Test real-time sync

### Week 1
- [ ] Gather user feedback
- [ ] Fix any issues
- [ ] Optimize performance
- [ ] Monitor database growth

### Month 1
- [ ] Plan improvements
- [ ] Add monitoring dashboards
- [ ] Review security
- [ ] Optimize costs

---

## Rollback Plan

If deployment fails:

```bash
# Heroku
heroku releases              # See deployment history
heroku releases:rollback     # Go to previous version

# Vercel
# Automatically keeps previous deployments
# Can roll back from dashboard

# GitHub
git revert <commit>
git push
```

---

## Support & Maintenance

### Regular Tasks
- [ ] Review logs daily
- [ ] Check database size
- [ ] Update dependencies monthly
- [ ] Run security updates
- [ ] Test backup restoration
- [ ] Monitor performance

### Emergency Contacts
- [ ] Have runbooks ready
- [ ] Team notified of escalation
- [ ] Monitoring alerts configured
- [ ] On-call rotation established

---

**You're ready for production! 🚀**

For detailed information, see:
- [SETUP_GUIDE.md](SETUP_GUIDE.md) - Setup details
- [VIVA_EXPLANATION.md](VIVA_EXPLANATION.md) - Technical details
- [README.md](README.md) - Full documentation

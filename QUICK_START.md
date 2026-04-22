# ⚡ Quick Reference Guide

## 🚀 START HERE - 5 Minutes Setup

### Prerequisites
- Node.js installed
- MongoDB (local) or MongoDB Atlas account
- Code editor (VS Code)

### Step 1: Backend (Terminal 1)
```bash
cd server
npm install
copy .env.example .env
# Edit .env with MongoDB URI and JWT_SECRET
npm run dev
```

✓ Should see: `🚀 Server is running on http://localhost:5000`

### Step 2: Frontend (Terminal 2)
```bash
cd client
npm install
npm start
```

✓ Browser opens at `http://localhost:3000`

---

## 📱 Using the App

| Action | Steps |
|--------|-------|
| **Register** | Click "Register here" → Fill form → Submit |
| **Login** | Enter email/password → Submit |
| **Add Task** | Click "+ Add Task" → Fill form → "Create Task" |
| **Edit Task** | Click "✏️ Edit" → Modify → "💾 Save" |
| **Delete Task** | Click "🗑️ Delete" → Confirm |
| **Filter Tasks** | Use sidebar buttons: All/Pending/In Progress/Completed |

---

## 🐛 Quick Fixes

### MongoDB won't connect
```bash
# Start MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
MONGODB_URI=mongodb+srv://username:password@cluster...
```

### Port already in use
```bash
# Change port in server/.env
PORT=5001

# Then update client .env:
REACT_APP_API_URL=http://localhost:5001/api
REACT_APP_SOCKET_URL=http://localhost:5001
```

### Clear login data
```javascript
// In browser console (F12)
localStorage.clear()
// Reload page
```

### See server errors
```bash
# Backend console shows all errors
# Check for red text in terminal running npm run dev
```

---

## 📁 Project Structure (Key Files)

```
server/
├── server.js           ← Start here, main server
├── models/User.js      ← User database schema
├── models/Task.js      ← Task database schema
├── controllers/        ← Business logic
├── routes/             ← API endpoints
└── middleware/         ← Authentication

client/
├── src/App.js          ← Main component
├── src/pages/          ← Pages (Login, Register, Dashboard)
├── src/components/     ← Reusable components
├── src/context/        ← State management
├── src/services/       ← API & Socket.io
└── src/styles/         ← CSS files
```

---

## 🔗 API Endpoints Reference

```bash
# Authentication
POST   /api/auth/register     → Register user
POST   /api/auth/login        → Login user
GET    /api/auth/me           → Get current user (needs token)

# Tasks
GET    /api/tasks             → Get all tasks (needs token)
POST   /api/tasks             → Create task (needs token)
PUT    /api/tasks/:id         → Update task (needs token)
DELETE /api/tasks/:id         → Delete task (needs token)
```

**How to include token in requests:**
```javascript
// Already handled in api.js
headers: {
  'Authorization': `Bearer ${token}`
}
```

---

## 🔐 Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/task_manager
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### Frontend (.env - optional, uses proxy)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

---

## 📊 Tech Stack Cheat Sheet

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Database** | MongoDB | Store users and tasks |
| **Backend** | Node.js + Express | Server & API |
| **Frontend** | React | User interface |
| **Real-time** | Socket.io | Instant updates |
| **Auth** | JWT | Secure authentication |
| **Password** | bcryptjs | Secure password storage |

---

## 🧪 Test Cases

### Must Test:
- [ ] Register new user
- [ ] Login with correct password
- [ ] Login fails with wrong password
- [ ] Create a task
- [ ] Edit task
- [ ] Delete task
- [ ] Filter by status
- [ ] Open 2 browsers → Create task in 1 → Appears in 2
- [ ] Edit task in 1 browser → Updates in 2 instantly
- [ ] Delete task in 1 browser → Removed from 2 instantly

---

## 🎯 Real-Time Testing (Most Important!)

```bash
# Browser 1
Open http://localhost:3000
Login with user

# Browser 2 (same user)
Open new browser window
http://localhost:3000
Login with SAME user

# Browser 1: Create task
Click "+ Add Task"
Fill form
Click "Create Task"

# Watch Browser 2
✓ Task appears WITHOUT refresh (Socket.io working!)

# Browser 2: Change status
Click "Edit"
Change status to "Completed"
Click "Save"

# Watch Browser 1
✓ Status updates WITHOUT refresh (Real-time sync working!)
```

---

## 📚 File Descriptions

### Backend Key Files

**`server.js`**
- Initializes Express server
- Sets up Socket.io
- Connects to MongoDB
- Defines routes and middleware

**`models/User.js`**
- User schema: username, email, password
- Password hashing before save
- Password comparison method

**`models/Task.js`**
- Task schema: title, description, status
- Reference to User (userId)
- Status enum: Pending, In Progress, Completed

**`controllers/authController.js`**
- register() - Create new user
- login() - Generate JWT token
- getMe() - Get current user

**`controllers/taskController.js`**
- getAllTasks() - Fetch user's tasks
- createTask() - Add new task
- updateTask() - Modify task
- deleteTask() - Remove task

**`middleware/auth.js`**
- protect() - Verify JWT token
- verifyToken() - Decode JWT

---

### Frontend Key Files

**`App.js`**
- Main app component
- Routes to Login/Register or Dashboard
- Provides Auth context

**`pages/Dashboard.js`**
- Main interface
- Fetches all tasks
- Connects to Socket.io
- Shows task form and list

**`components/TaskForm.js`**
- Form to create new task
- Sends to API
- Emits Socket event

**`components/TaskList.js`**
- Displays all tasks
- Listens for Socket events
- Updates on real-time changes

**`components/TaskItem.js`**
- Individual task card
- Edit/Delete buttons
- Status display

**`context/AuthContext.js`**
- Auth state (user, token)
- Dispatch actions
- Persist token to localStorage

**`context/TaskContext.js`**
- Task list state
- Filter state
- Methods to update tasks

**`services/api.js`**
- Axios instance
- Auto-add token to requests
- API methods

**`services/socket.js`**
- Socket.io client wrapper
- Event listeners
- Event emitters

---

## 🎨 UI Features

### Login/Register Page
- Email/password form
- Form validation
- Link to switch between login/register
- Loading state on button

### Dashboard
- Welcome message with username
- Logout button
- Task filter buttons
- "+ Add Task" button
- Real-time task list

### Task Card
- Title and description
- Status badge (color-coded)
- Created date
- Edit button (✏️)
- Delete button (🗑️)

### Task Form
- Title input (required)
- Description textarea
- Status dropdown
- Create button

---

## ⚙️ How It Works (Simple Explanation)

### User Login
```
User enters email/password
    ↓
Frontend sends to /api/auth/login
    ↓
Backend checks password (uses bcrypt)
    ↓
Generates JWT token
    ↓
Token sent back to frontend
    ↓
Frontend saves in localStorage
    ↓
Frontend redirects to Dashboard
```

### Create Task
```
User fills task form
    ↓
Submit sends to /api/tasks
    ↓
Backend saves to MongoDB
    ↓
Backend broadcasts via Socket.io
    ↓
All user's tabs receive update
    ↓
Task appears instantly (no refresh!)
```

### Update Task
```
User edits task
    ↓
Sends PUT request to /api/tasks/:id
    ↓
Backend updates MongoDB
    ↓
Broadcasts to all user's tabs
    ↓
All tabs show updated task instantly
```

---

## 🔧 Useful Commands

```bash
# Backend
npm install              # Install dependencies
npm run dev             # Start with auto-reload (nodemon)
npm start               # Start production server

# Frontend
npm install             # Install dependencies
npm start               # Start dev server (auto-refresh)
npm run build           # Build for production
npm test                # Run tests

# Database
mongod                  # Start MongoDB locally
mongosh                 # Connect to MongoDB shell

# Git (if using version control)
git init                # Initialize git
git add .               # Stage all files
git commit -m "msg"     # Commit changes
git push                # Push to GitHub
```

---

## 🌐 URLs

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:3000 |
| **Backend API** | http://localhost:5000 |
| **MongoDB** | mongodb://localhost:27017 |
| **Health Check** | http://localhost:5000/api/health |

---

## 📞 Common Error Messages

| Error | Cause | Fix |
|-------|-------|-----|
| "Cannot connect to MongoDB" | MongoDB not running | Run `mongod` |
| "Port 5000 in use" | Another app using port | Kill process or change port |
| "Token not valid" | Expired or corrupted token | Clear localStorage, login again |
| "CORS error" | Frontend can't reach backend | Check backend is running on 5000 |
| "Socket.io won't connect" | Backend not running | Restart `npm run dev` |
| "Password incorrect" | Wrong password entered | Try again or reset |
| "User not found" | Email doesn't exist | Register new account |

---

## 🎓 Learning Points

- **MERN Stack**: Modern full-stack JavaScript
- **Socket.io**: Real-time communication
- **JWT**: Stateless authentication
- **bcryptjs**: Secure password hashing
- **Context API**: State management
- **Mongoose**: MongoDB schema validation
- **REST APIs**: Standard HTTP methods
- **Responsive Design**: Mobile-friendly UI

---

## 📝 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend loads at localhost:3000
- [ ] Register works
- [ ] Login works
- [ ] Create task works
- [ ] Edit task works
- [ ] Delete task works
- [ ] Filter buttons work
- [ ] Real-time update works (2 browsers)
- [ ] Logout works
- [ ] Token stored in localStorage

---

## 🚀 Next Steps (After Setup)

1. ✅ Run locally and test all features
2. ✅ Understand each file's purpose
3. ✅ Try modifying code (add features, change UI)
4. ✅ Deploy to cloud (Heroku, Vercel)
5. ✅ Add more features (notifications, reminders, etc.)
6. ✅ Write tests
7. ✅ Optimize performance

---

## 💾 Backup & Recovery

```bash
# Export MongoDB data
mongodump --out ./backup

# Restore MongoDB data
mongorestore ./backup

# Backup GitHub repository
git push origin main
```

---

## 🎯 Project Completion Checklist

- [x] Backend API complete with all endpoints
- [x] Frontend UI with all pages and components
- [x] Authentication system (JWT)
- [x] Task CRUD operations
- [x] Real-time synchronization (Socket.io)
- [x] Database schema design
- [x] Error handling and validation
- [x] Responsive design
- [x] Toast notifications
- [x] Environment configuration
- [x] Documentation (README, Setup Guide, Viva Explanation)
- [x] Code comments and clean code
- [x] Production-ready structure

---

**You're all set! Happy coding! 🎉**

For more details, see:
- **SETUP_GUIDE.md** - Comprehensive setup instructions
- **VIVA_EXPLANATION.md** - Deep dive technical explanation
- **README.md** - Full project documentation

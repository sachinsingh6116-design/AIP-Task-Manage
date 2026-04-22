# 📂 Complete Project Structure

```
root/
│
├── 📄 README.md                         ← Start here! Full project overview
├── 📄 QUICK_START.md                    ← 5-minute setup guide
├── 📄 SETUP_GUIDE.md                    ← Detailed setup & deployment
├── 📄 VIVA_EXPLANATION.md               ← Technical deep dive
│
├── 📁 server/                           ← Backend (Node.js + Express)
│   ├── 📄 package.json                  ← Dependencies & scripts
│   ├── 📄 .env.example                  ← Environment template
│   ├── 📄 .gitignore                    ← Git ignore rules
│   ├── 📄 server.js                     ← Main server file (START HERE)
│   │
│   ├── 📁 config/
│   │   └── 📄 db.js                     ← MongoDB connection
│   │
│   ├── 📁 models/
│   │   ├── 📄 User.js                   ← User schema + password hashing
│   │   └── 📄 Task.js                   ← Task schema
│   │
│   ├── 📁 controllers/
│   │   ├── 📄 authController.js         ← Register, login logic
│   │   └── 📄 taskController.js         ← CRUD operations
│   │
│   ├── 📁 routes/
│   │   ├── 📄 auth.js                   ← /api/auth endpoints
│   │   └── 📄 tasks.js                  ← /api/tasks endpoints
│   │
│   └── 📁 middleware/
│       └── 📄 auth.js                   ← JWT verification
│
├── 📁 client/                           ← Frontend (React)
│   ├── 📄 package.json                  ← Dependencies & scripts
│   ├── 📄 .gitignore                    ← Git ignore rules
│   │
│   ├── 📁 public/
│   │   └── 📄 index.html                ← HTML entry point
│   │
│   └── 📁 src/
│       ├── 📄 index.js                  ← React DOM render
│       ├── 📄 index.css                 ← Global CSS
│       ├── 📄 App.js                    ← Main app component
│       ├── 📄 App.css                   ← App styles
│       │
│       ├── 📁 pages/
│       │   ├── 📄 Login.js              ← Login page
│       │   ├── 📄 Register.js           ← Registration page
│       │   └── 📄 Dashboard.js          ← Main dashboard
│       │
│       ├── 📁 components/
│       │   ├── 📄 TaskForm.js           ← Create task form
│       │   ├── 📄 TaskList.js           ← Task list container
│       │   └── 📄 TaskItem.js           ← Individual task card
│       │
│       ├── 📁 context/
│       │   ├── 📄 AuthContext.js        ← Auth state management
│       │   └── 📄 TaskContext.js        ← Task state management
│       │
│       ├── 📁 services/
│       │   ├── 📄 api.js                ← Axios API client
│       │   └── 📄 socket.js             ← Socket.io wrapper
│       │
│       └── 📁 styles/
│           ├── 📄 Auth.css              ← Login/Register styles
│           ├── 📄 Dashboard.css         ← Dashboard styles
│           ├── 📄 TaskForm.css          ← Task form styles
│           ├── 📄 TaskList.css          ← Task list styles
│           └── 📄 TaskItem.css          ← Task item styles
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │              REACT FRONTEND (client/src/)                  │ │
│  ├────────────────────────────────────────────────────────────┤ │
│  │                                                             │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │         App.js (Main Component)                      │  │ │
│  │  │  ├─ AuthContext (user, token)                        │  │ │
│  │  │  └─ TaskContext (tasks, filter)                      │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  │                          │                                  │ │
│  │     ┌────────────────────┼────────────────────┐             │ │
│  │     ▼                    ▼                    ▼             │ │
│  │  ┌──────────┐        ┌──────────┐      ┌──────────────┐   │ │
│  │  │  Login   │ ──────▶│ Register │ ────▶│ Dashboard    │   │ │
│  │  │  Page    │        │  Page    │      │ (Main Page)  │   │ │
│  │  └──────────┘        └──────────┘      └──────────────┘   │ │
│  │                                              │              │ │
│  │                                              │              │ │
│  │                        ┌─────────────────────┼──────────┐   │ │
│  │                        ▼                     ▼          ▼   │ │
│  │                  ┌──────────┐        ┌──────────┐  ┌──────────┐
│  │                  │TaskForm  │        │TaskList  │  │Filter    │
│  │                  │(Create)  │        │(Display) │  │(Status)  │
│  │                  └──────────┘        └──────────┘  └──────────┘
│  │                                            │
│  │                        ┌───────────────────┼───────────────────┐
│  │                        ▼                                        │
│  │                  ┌──────────────┐                              │
│  │                  │ TaskItem     │ (Individual Task Card)        │
│  │                  │ (Edit/Delete)│                              │
│  │                  └──────────────┘                              │
│  │                                                             │ │
│  └────────────────────────────────────────────────────────────┘ │
│                           │                                       │
│                    ┌──────┴──────┐                                │
│                    ▼             ▼                                │
│              ┌─────────┐    ┌──────────────┐                     │
│              │ api.js  │    │  socket.js   │                     │
│              │(Axios)  │    │(Socket.io)   │                     │
│              └────┬────┘    └──────┬───────┘                     │
└───────────────────┼─────────────────┼──────────────────────────────┘
                    │                 │
                    │ HTTP REST API   │ WebSocket
                    │                 │
                    ▼                 ▼
        ┌───────────────────────────────────┐
        │   EXPRESS SERVER (server/)        │
        ├───────────────────────────────────┤
        │                                   │
        │ PORT: 5000                        │
        │ server.js (Main file)             │
        │                                   │
        │ ┌─────────────────────────────┐   │
        │ │ Routes & Middleware         │   │
        │ │ ├─ /api/auth/*              │   │
        │ │ ├─ /api/tasks/*             │   │
        │ │ └─ auth.js (JWT verify)     │   │
        │ └─────────────────────────────┘   │
        │              │                    │
        │              ▼                    │
        │ ┌─────────────────────────────┐   │
        │ │ Controllers                 │   │
        │ │ ├─ authController.js        │   │
        │ │ └─ taskController.js        │   │
        │ └─────────────────────────────┘   │
        │              │                    │
        │              ▼                    │
        │ ┌─────────────────────────────┐   │
        │ │ Models (Schemas)            │   │
        │ │ ├─ User.js (Schema)         │   │
        │ │ └─ Task.js (Schema)         │   │
        │ └─────────────────────────────┘   │
        │              │                    │
        │ Socket Events (Real-time)         │
        │ ├─ task-created                   │
        │ ├─ task-updated                   │
        │ └─ task-deleted                   │
        └────────────┬────────────────────┘
                     │
                     ▼
        ┌───────────────────────────────────┐
        │   MONGODB DATABASE                │
        ├───────────────────────────────────┤
        │                                   │
        │ Collections:                      │
        │ ├─ users (documents)              │
        │ │  ├─ username                    │
        │ │  ├─ email                       │
        │ │  ├─ password (hashed)           │
        │ │  └─ timestamps                  │
        │ │                                 │
        │ └─ tasks (documents)              │
        │    ├─ title                       │
        │    ├─ description                 │
        │    ├─ status                      │
        │    ├─ userId (reference)          │
        │    └─ timestamps                  │
        │                                   │
        └───────────────────────────────────┘
```

---

## 🔄 Request Flow Example

### Create Task Flow:

```
User clicks "Create Task"
        ↓
TaskForm.js handleSubmit()
        ↓
calls api.createTask(formData)
        ↓
Axios sends: POST /api/tasks
+ Header: Authorization: Bearer {token}
+ Body: { title, description, status }
        ↓
Express server receives
        ↓
routes/tasks.js matches POST /api/tasks
        ↓
middleware/auth.js verifies token
        ↓
controllers/taskController.js createTask()
        ↓
Mongoose saves to MongoDB
        ↓
Returns created task with _id
        ↓
server.js emits Socket event: 'task-created'
        ↓
socket.js listener on client receives
        ↓
TaskContext addTask() updates state
        ↓
TaskList component re-renders
        ↓
New task appears in UI instantly!
        ↓
Toast notification: "Task created successfully"
```

---

## 🔐 Authentication Flow:

```
User Registration:
  Form Submit → authController.register()
    → Check if user exists
    → Hash password (bcrypt)
    → Save to MongoDB
    → Generate JWT token
    → Return token & user
    → Store in localStorage
    → Redirect to Dashboard

User Login:
  Form Submit → authController.login()
    → Find user by email
    → Verify password (bcrypt compare)
    → Generate JWT token
    → Return token & user
    → Store in localStorage
    → Redirect to Dashboard

Protected Route:
  Request to /api/tasks
    → middleware/auth.js protect()
    → Extract token from Authorization header
    → Verify token signature
    → Decode to get userId
    → Attach user to request
    → Pass to controller
    → Controller uses req.user.id
    → Query only this user's tasks
```

---

## 📡 Socket.io Real-Time Flow:

```
Frontend connects:
  socket = io("http://localhost:5000")
    → Server receives connection
    → socket.emit('join', token)
    → Backend verifies token
    → socket.join(`user-${userId}`)
    → User now in private room

Task Created in Browser 1:
  socket.emit('task-created', task)
    → Backend receives
    → io.to(`user-${userId}`).emit('task-created', task)
    → Broadcasts to all user's connections
    → Browser 1 receives update
    → Browser 2 receives update
    → Both update UI without refresh

Real-time listeners:
  socket.on('task-created', (task) => addTask(task))
  socket.on('task-updated', (task) => updateTaskLocal(task))
  socket.on('task-deleted', (taskId) => deleteTaskLocal(taskId))
```

---

## 📋 File Responsibilities

### Backend Files:

| File | Responsibility |
|------|-----------------|
| **server.js** | Initialize Express, Socket.io, routes, middleware |
| **config/db.js** | Connect to MongoDB |
| **models/User.js** | User schema, password hashing |
| **models/Task.js** | Task schema with userId reference |
| **controllers/authController.js** | Register, login, getMe logic |
| **controllers/taskController.js** | CRUD operations for tasks |
| **routes/auth.js** | Auth API routes |
| **routes/tasks.js** | Task API routes |
| **middleware/auth.js** | JWT verification |

### Frontend Files:

| File | Responsibility |
|------|-----------------|
| **index.js** | React DOM render |
| **App.js** | Main component, routing logic |
| **context/AuthContext.js** | Auth state, dispatch |
| **context/TaskContext.js** | Task state, filters |
| **services/api.js** | Axios client, API calls |
| **services/socket.js** | Socket.io wrapper |
| **pages/Login.js** | Login form & logic |
| **pages/Register.js** | Registration form & logic |
| **pages/Dashboard.js** | Main interface |
| **components/TaskForm.js** | Create task form |
| **components/TaskList.js** | Display all tasks |
| **components/TaskItem.js** | Individual task card |

---

## 🎯 Key Features Location

| Feature | Frontend | Backend |
|---------|----------|---------|
| **User Registration** | Register.js | authController.register() |
| **User Login** | Login.js | authController.login() |
| **Authentication** | AuthContext.js | middleware/auth.js |
| **Create Task** | TaskForm.js | taskController.createTask() |
| **View Tasks** | TaskList.js | taskController.getAllTasks() |
| **Edit Task** | TaskItem.js | taskController.updateTask() |
| **Delete Task** | TaskItem.js | taskController.deleteTask() |
| **Real-time Updates** | socket.js | Socket events in server.js |
| **Task Filtering** | TaskContext.js | N/A (frontend only) |
| **Data Persistence** | localStorage (token) | MongoDB |

---

## ⚙️ Environment Variables

### Backend (.env)
```
MONGODB_URI          # MongoDB connection string
JWT_SECRET          # Secret key for JWT signing
PORT                # Server port (default: 5000)
NODE_ENV            # development/production
CLIENT_URL          # Frontend URL for CORS
```

### Frontend (.env - optional)
```
REACT_APP_API_URL       # Backend API URL
REACT_APP_SOCKET_URL    # Socket.io server URL
```

---

## 📚 Dependencies

### Backend
```json
{
  "express": "API framework",
  "mongoose": "MongoDB ODM",
  "socket.io": "Real-time communication",
  "jsonwebtoken": "JWT authentication",
  "bcryptjs": "Password hashing",
  "cors": "Cross-origin requests",
  "dotenv": "Environment variables"
}
```

### Frontend
```json
{
  "react": "UI library",
  "react-dom": "React rendering",
  "axios": "HTTP client",
  "socket.io-client": "Socket.io client",
  "react-toastify": "Toast notifications",
  "react-scripts": "Create React App scripts"
}
```

---

## 🚀 Startup Sequence

### Terminal 1 (Database)
```bash
mongod
# MongoDB listening on localhost:27017
```

### Terminal 2 (Backend)
```bash
cd server
npm run dev
# Express listening on localhost:5000
# Socket.io listening on same port
# Connected to MongoDB
```

### Terminal 3 (Frontend)
```bash
cd client
npm start
# React dev server opens http://localhost:3000
# Connects to backend http://localhost:5000
# Connects to Socket.io
```

---

**This structure provides a clean, scalable, production-ready MERN application! 🎉**

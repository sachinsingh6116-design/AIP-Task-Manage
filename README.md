# Real-Time Task Manager MERN Application

## 📋 Project Overview

A full-stack, production-ready **Real-Time Task Manager** built with the MERN stack (MongoDB, Express, React, Node.js) and Socket.io for real-time synchronization across multiple clients.

---

## 🎯 Key Features

✅ **User Authentication**
- JWT-based authentication
- Secure password hashing with bcryptjs
- User registration and login

✅ **Task Management (CRUD)**
- Create, Read, Update, Delete tasks
- Task status: Pending, In Progress, Completed
- Real-time updates across all clients

✅ **Real-Time Updates (Socket.io)**
- Instant task creation notifications
- Live task updates
- Automatic task deletion sync

✅ **Responsive UI**
- Modern, clean interface
- Task filtering by status
- Toast notifications for user feedback
- Mobile-friendly design

---

## 📁 Project Structure

```
root/
├── server/
│   ├── models/
│   │   ├── User.js           # User schema with password hashing
│   │   └── Task.js           # Task schema with references
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   └── tasks.js          # Task CRUD routes
│   ├── controllers/
│   │   ├── authController.js # Auth logic
│   │   └── taskController.js # Task logic
│   ├── middleware/
│   │   └── auth.js           # JWT verification middleware
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── server.js             # Main server file
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── public/
│   │   └── index.html        # HTML entry point
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.js      # Login page
│   │   │   ├── Register.js   # Registration page
│   │   │   └── Dashboard.js  # Main dashboard
│   │   ├── components/
│   │   │   ├── TaskForm.js   # Task creation form
│   │   │   ├── TaskList.js   # Task list container
│   │   │   └── TaskItem.js   # Individual task card
│   │   ├── context/
│   │   │   ├── AuthContext.js    # Auth state management
│   │   │   └── TaskContext.js    # Task state management
│   │   ├── services/
│   │   │   ├── api.js        # Axios API client
│   │   │   └── socket.js     # Socket.io client
│   │   ├── styles/
│   │   │   ├── Auth.css
│   │   │   ├── Dashboard.css
│   │   │   ├── TaskForm.css
│   │   │   ├── TaskList.css
│   │   │   └── TaskItem.css
│   │   ├── App.js            # Main app component
│   │   ├── index.js          # React entry point
│   │   └── App.css
│   ├── package.json
│   └── .gitignore
│
└── README.md
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure `.env`:**
   ```
   MONGODB_URI=mongodb://localhost:27017/task_manager
   JWT_SECRET=your_jwt_secret_key_change_in_production
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:3000
   ```

   **For MongoDB Atlas:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task_manager?retryWrites=true&w=majority
   ```

5. **Start the server:**
   ```bash
   npm start        # Production mode
   npm run dev      # Development mode (with nodemon)
   ```

   ✓ Server should run on `http://localhost:5000`

---

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional):**
   ```
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_SOCKET_URL=http://localhost:5000
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

   ✓ Frontend should open at `http://localhost:3000`

---

## 📡 API Endpoints

### Authentication
```
POST   /api/auth/register     - Register new user
POST   /api/auth/login        - Login user
GET    /api/auth/me           - Get current user (Protected)
```

### Tasks
```
GET    /api/tasks             - Get all user tasks (Protected)
POST   /api/tasks             - Create new task (Protected)
PUT    /api/tasks/:id         - Update task (Protected)
DELETE /api/tasks/:id         - Delete task (Protected)
```

---

## 🔐 Authentication Flow

1. **Register**: User provides username, email, password
2. **Hash**: Password hashed with bcryptjs (salt rounds: 10)
3. **JWT**: Token generated (expires in 30 days)
4. **Storage**: Token stored in localStorage
5. **Protected Routes**: Token included in Authorization header (`Bearer token`)

---

## 🔄 Real-Time Features (Socket.io)

### Socket Events:

**Client → Server:**
- `join` - User joins their private room
- `task-created` - Broadcast when task created
- `task-updated` - Broadcast when task updated
- `task-deleted` - Broadcast when task deleted

**Server → Client:**
- `task-created` - Notify of new task
- `task-updated` - Notify of task update
- `task-deleted` - Notify of task deletion

### How it Works:
1. User connects to Socket.io server with JWT token
2. Socket joins user-specific room (`user-{userId}`)
3. When task changes, server broadcasts to user's room
4. All client instances of that user receive real-time update

---

## 💾 Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  username: String (unique, min 3),
  email: String (unique, email format),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Task Model
```javascript
{
  _id: ObjectId,
  title: String (required),
  description: String,
  status: String (enum: ['Pending', 'In Progress', 'Completed']),
  userId: ObjectId (ref: User),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🎨 Frontend Features

### Pages:
1. **Login** - Email & password authentication
2. **Register** - User account creation
3. **Dashboard** - Main task management interface

### Components:
- **TaskForm** - Create new tasks
- **TaskList** - Display all tasks with filtering
- **TaskItem** - Individual task card with edit/delete

### State Management:
- **AuthContext** - User authentication state
- **TaskContext** - Task data and filtering

### Real-Time Updates:
- Tasks update instantly across all tabs/browsers
- Socket.io events trigger context updates
- UI reflects changes immediately

---

## 📦 Dependencies

### Backend
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `socket.io` - Real-time communication
- `jsonwebtoken` - JWT authentication
- `bcryptjs` - Password hashing
- `dotenv` - Environment variables
- `cors` - Cross-origin requests

### Frontend
- `react` - UI library
- `axios` - HTTP client
- `socket.io-client` - WebSocket client
- `react-toastify` - Toast notifications

---

## 🧪 Testing the Application

### Test User Flow:

1. **Register**: Open app → Click Register → Fill form → Create account
2. **Login**: Login with credentials
3. **Create Task**: Click "Add Task" → Fill form → Submit
4. **Edit Task**: Click "Edit" → Update details → Save
5. **Change Status**: Edit → Select new status → Save
6. **Delete Task**: Click "Delete" → Confirm
7. **Filter**: Use sidebar to filter by status

### Test Real-Time Features:

1. **Open 2 Browser Tabs**: Both logged in
2. **Create Task**: In tab 1, create new task
3. **Watch Tab 2**: Task appears instantly without refresh
4. **Update Task**: Edit in tab 1
5. **Watch Tab 2**: Updates reflect immediately
6. **Delete Task**: Delete in tab 1
7. **Watch Tab 2**: Task disappears instantly

---

## 🐛 Error Handling

### Frontend:
- Toast notifications for all operations
- Form validation before submission
- Network error handling
- Loading states for async operations

### Backend:
- Proper HTTP status codes
- Error messages in responses
- Mongoose validation errors
- JWT verification errors
- Authorization checks

---

## 🚀 Production Deployment

### Backend (Heroku/Render):
1. Set environment variables on platform
2. Ensure MongoDB connection string is set
3. Deploy from GitHub repository
4. Server runs on assigned port

### Frontend (Vercel/Netlify):
1. Update API URLs to production backend
2. Build: `npm run build`
3. Deploy build folder
4. Frontend runs on assigned domain

### Environment Variables:
- Keep `JWT_SECRET` secure
- Use production MongoDB URI
- Update `CLIENT_URL` in backend
- Update `REACT_APP_API_URL` in frontend

---

## 📝 Code Highlights

### Password Hashing:
```javascript
userSchema.pre('save', async function (next) {
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});
```

### JWT Generation:
```javascript
const token = jwt.sign({ id }, process.env.JWT_SECRET, {
  expiresIn: '30d',
});
```

### Protected Route:
```javascript
router.get('/', protect, getAllTasks);
```

### Socket.io Room:
```javascript
socket.join(`user-${decoded.id}`);
io.to(`user-${decoded.id}`).emit('task-created', task);
```

---

## ⚡ Performance Optimizations

1. **Socket.io Rooms** - Messages only sent to relevant users
2. **JWT Verification** - Secure API access
3. **Middleware** - Efficient request processing
4. **Context API** - Local state management
5. **Lazy Loading** - Import components as needed

---

## 🔒 Security Best Practices

✓ Password hashing with bcrypt
✓ JWT token expiration (30 days)
✓ CORS configuration
✓ Protected API routes
✓ User data isolation (each user sees only their tasks)
✓ Environment variables for secrets
✓ MongoDB injection protection (Mongoose)

---

## 💡 Viva Explanation Points

1. **MERN Stack**: MongoDB for data, Express for API, React for UI, Node for server
2. **Socket.io**: Enables real-time bidirectional communication
3. **JWT**: Stateless authentication, no server-side session needed
4. **Context API**: Global state management without Redux
5. **Middleware**: Protects routes, validates tokens
6. **Mongoose Schema**: Defines data structure and validations
7. **REST API**: Standard HTTP methods for CRUD operations
8. **Real-Time Updates**: Socket events trigger UI updates instantly

---

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

---

## 📄 License

MIT License - Feel free to use for learning and projects

---

## 📞 Support

For issues or questions:
1. Check the README
2. Review error messages
3. Check browser console
4. Check server logs

---

**Happy Coding! 🎉**

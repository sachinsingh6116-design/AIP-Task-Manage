require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const connectDB = require('./config/db');
const { verifyToken } = require('./middleware/auth');

// Import routes
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

// Initialize app
const app = express();
const server = http.createServer(app);

// CORS configuration
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log(`✓ New client connected: ${socket.id}`);

  // Store user ID with socket
  socket.on('join', (token) => {
    const decoded = verifyToken(token);
    if (decoded) {
      socket.userId = decoded.id;
      socket.join(`user-${decoded.id}`); // Join room for specific user
      console.log(`✓ User ${decoded.id} joined room`);
    }
  });

  // Task events
  socket.on('task-created', (task) => {
    if (socket.userId) {
      io.to(`user-${socket.userId}`).emit('task-created', task);
    }
  });

  socket.on('task-updated', (task) => {
    if (socket.userId) {
      io.to(`user-${socket.userId}`).emit('task-updated', task);
    }
  });

  socket.on('task-deleted', (taskId) => {
    if (socket.userId) {
      io.to(`user-${socket.userId}`).emit('task-deleted', taskId);
    }
  });

  socket.on('disconnect', () => {
    console.log(`✗ Client disconnected: ${socket.id}`);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📡 Socket.io is running`);
});

# 🚀 Real-Time Task Manager (MERN + Socket.io)

## 📌 Project Overview

This is a **Real-Time Task Manager Web Application** built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with **Socket.io integration** for real-time updates.

The application allows users to **create, update, delete, and manage tasks**, while changes are instantly reflected across all connected clients.

---

## ✨ Features

* 🔐 User Authentication (Login/Register with JWT)
* 📝 Task Management (CRUD Operations)
* ⚡ Real-Time Updates using Socket.io
* 📊 Task Status Filtering (Pending / In Progress / Completed)
* 🎯 Responsive UI with modern design
* 🔄 RESTful APIs (GET, POST, PUT, DELETE)

---

## 🛠️ Tech Stack

### Frontend:

* React.js
* Axios
* CSS / Tailwind

### Backend:

* Node.js
* Express.js

### Database:

* MongoDB (Mongoose)

### Real-Time:

* Socket.io

---

## 📂 Project Structure

```
root/
│
├── client/        # React frontend
│
├── server/        # Node + Express backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── config/
│
└── package.json
```

---

## ⚙️ Installation & Setup

### 1. Clone Repository

```
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

---

### 2. Setup Backend

```
cd server
npm install
node server.js
```

---

### 3. Setup Frontend

```
cd client
npm install
npm start
```

---

### 4. MongoDB Setup

Update your MongoDB connection string in:

```
server/config/db.js
```

Example:

```
mongodb://127.0.0.1:27017/taskmanager
```

OR MongoDB Atlas:

```
mongodb+srv://username:password@cluster.mongodb.net/taskmanager
```

---

## 🔗 API Endpoints

### Auth Routes:

* POST `/api/auth/register`
* POST `/api/auth/login`

### Task Routes:

* GET `/api/tasks`
* POST `/api/tasks`
* PUT `/api/tasks/:id`
* DELETE `/api/tasks/:id`

---

## 🧠 How It Works

* User logs in and gets a JWT token
* Token is used to access protected routes
* Tasks are stored in MongoDB
* Socket.io updates all clients in real-time when:

  * Task is created
  * Task is updated
  * Task is deleted

---

## 🎓 Viva Explanation (Short)

This project demonstrates:

* Full-stack development using MERN
* REST API design and CRUD operations
* Real-time communication using WebSockets (Socket.io)
* Authentication and secure routes

---

## 🚀 Future Improvements

* Add notifications 🔔
* Add due dates & reminders
* Drag-and-drop task board
* Dark mode 🌙

---

## 👨‍💻 Author

Sachin Kumar

---

## ⭐ If you like this project

Give it a star on GitHub ⭐

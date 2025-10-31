# Simple Task App

A quick full-stack task management app demonstrating all HTTP methods with React, Tailwind, Node.js, and MongoDB.

## Features
- **GET**: Fetch all tasks
- **POST**: Create new tasks
- **PUT**: Update entire task (edit mode)
- **PATCH**: Toggle task completion status
- **DELETE**: Remove tasks

## Quick Setup

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   ```

3. **Start MongoDB** (make sure it's running on localhost:27017)

4. **Run the app:**
   ```bash
   # Start backend server (port 5001)
   node server.js
   
   # In another terminal, start frontend (port 3000)
   cd client
   npm start
   ```

   Or use the convenient command: `npm run dev` to start both simultaneously.

## API Endpoints
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update entire task
- `PATCH /api/tasks/:id` - Partially update task
- `DELETE /api/tasks/:id` - Delete task

## Tech Stack
- **Frontend**: React, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Dev Tools**: Nodemon, Concurrently
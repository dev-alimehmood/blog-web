# Blog Web App

A full-stack blog application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## Features

- RESTful API with Express and Node.js
- MongoDB database integration using Mongoose
- React frontend using Vite
- Styling with Tailwind CSS
- Authentication with JWT and bcryptjs

## Project Structure

- `frontend/` - React frontend application
- `backend/` - Node.js/Express backend server

## Prerequisites

- Node.js installed
- MongoDB installed or a MongoDB Atlas URI

## Setup and Installation

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the `backend` directory and add your MongoDB connection string and JWT secret:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```
4. Start the backend server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Available Scripts

### Backend (`/backend`)
- `npm start` - Starts the backend server.

### Frontend (`/frontend`)
- `npm run dev` - Starts the development server using Vite.
- `npm run build` - Builds the app for production.
- `npm run preview` - Locally preview the production build.
- `npm run lint` - Lints the codebase.

## Tech Stack

**Frontend:** React, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs

#!/bin/bash

echo "Starting MERN BlogWeb application..."

# Start Backend in the background
echo "Starting backend..."
cd backend
node server.js &
BACKEND_PID=$!

# Move back to root and start Frontend
cd ..

echo "Starting frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!

echo "========================================="
echo "Both servers are running."
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Press Ctrl+C to stop both servers."
echo "========================================="

# Trap Ctrl+C to kill both background processes
trap "echo 'Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT

# Wait for processes
wait $BACKEND_PID $FRONTEND_PID

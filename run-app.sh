#!/bin/bash

echo "Starting PakTech Interview Application (NestJS + React)..."

# Kill any existing processes on our ports
pkill -f "ts-node" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true

# Start the NestJS backend
echo "Starting NestJS backend on port 3001..."
cd backend
npx ts-node src/main.ts &
BACKEND_PID=$!

# Wait for backend to initialize
sleep 5

# Start the React frontend with Vite
echo "Starting React frontend on port 5000..."
cd ../frontend
npx vite --host 0.0.0.0 --port 5000 &
FRONTEND_PID=$!

# Handle shutdown
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" SIGINT SIGTERM EXIT

echo "Application started!"
echo "  - Backend: http://localhost:3001"
echo "  - Frontend: http://localhost:5000"

# Wait for any process to exit
wait $BACKEND_PID $FRONTEND_PID

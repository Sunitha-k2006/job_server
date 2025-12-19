# MongoDB Setup Instructions

## Option 1: MongoDB Atlas (Cloud - Recommended)

1. Go to https://cloud.mongodb.com
2. Create a free account
3. Create a new cluster (free tier)
4. Go to Database Access → Add Database User
5. Go to Network Access → Add IP Address (0.0.0.0/0 for testing)
6. Go to Clusters → Connect → Connect your application
7. Copy the connection string
8. Replace MONGODB_URI in .env file

## Option 2: Local MongoDB

1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Install MongoDB
3. Start MongoDB service
4. The current connection string will work

## Current Error Fix

The "Registration failed" error is because MongoDB is not connected. 
Restart the server after setting up MongoDB:

```bash
cd server
npm run dev
```

The server should show "MongoDB Connected" instead of the connection error.
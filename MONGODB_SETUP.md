# MongoDB Compass Setup Instructions

## Step 1: Install MongoDB Community Server
1. Download from: https://www.mongodb.com/try/download/community
2. Install with default settings
3. MongoDB will start automatically as a service

## Step 2: Install MongoDB Compass (GUI)
1. Download from: https://www.mongodb.com/try/download/compass
2. Install and open MongoDB Compass
3. Connect to: `mongodb://localhost:27017`

## Step 3: Start Backend Server
```bash
cd backend
npm install
npm start
```

## Step 4: Open Frontend
Open `index.html` in your browser

## Verify Connection
- MongoDB Compass should show connection to localhost:27017
- Backend console should show "MongoDB connected to localhost:27017"
- Database "aadhar_db" will be created automatically when first record is added

## Troubleshooting
If connection fails:
1. Check if MongoDB service is running in Windows Services
2. Try restarting MongoDB service
3. Ensure port 27017 is not blocked by firewall
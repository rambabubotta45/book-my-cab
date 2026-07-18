# Steps for Execution

## Step 1: Set Up the Frontend (React App)
```bash
cd client
npm install
npm run dev
```
The app runs on `http://localhost:5173`

## Step 2: Set Up the Backend (Express Server)
Open a new terminal tab/window:
```bash
cd server
npm install
```

## Step 3: Configure Environment Variables
Inside `server/`, create a `.env` file (copy from `.env.example`):
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=8000
```

## Step 4: Start the Backend Server
```bash
npm run dev
```
The server runs on `http://localhost:8000`

## Step 5: Create an Admin Account
There's no default admin seeded — hit `POST /api/admin/register` once
(e.g. via Postman or a quick form) to create your first admin login.

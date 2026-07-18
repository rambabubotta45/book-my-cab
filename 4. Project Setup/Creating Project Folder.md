# Creating the Project Folder

1. Create a new root folder for the project.
2. Inside it, create two folders: `client` and `server`.
3. Open the root folder in VS Code.

## Client (React + Vite)
```bash
cd client
npm create vite@latest . -- --template react
# Select: React, JavaScript
npm install
npm run dev
```

## Server (Express)
```bash
cd server
npm init -y
```
Create the following:
- `server.js`
- `models/`, `controllers/`, `routes/`

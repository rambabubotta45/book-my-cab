# 🚕 Cab Booking App (UCab App)

A full-stack cab booking application built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js), following the **MVC architecture pattern**.

Reliable. Fast. Affordable. Book cabs anytime, anywhere.

Built using this template: https://github.com/Ravi-teja-777/AI-ML-and-GEN-AI-Track-Project-Template

## 📂 Repository Guide

This repo follows a staged, numbered documentation structure alongside the working code:

| Folder | Contents |
|---|---|
| `1. Brainstorming & Ideation/` | Problem statement, idea, MoSCoW prioritization |
| `2. Requirement Gathering/` | Roles & responsibilities, feature list |
| `3. Technical Architecture/` | Architecture layers, data flow, ER diagram, MVC pattern |
| `4. Project Setup/` | Project scaffolding steps, MongoDB configuration |
| `5. Development & Explanation/` | Backend + frontend component breakdown, schemas |
| `6. Execution & Deployment/` | How to run the app end-to-end |
| `7. Demo Screenshots/` | UI screenshots of the working app |
| `client/` | React frontend (working code) |
| `server/` | Express backend (working code) |

---

## 📐 Technical Architecture

- **Client Layer (React.js):** Cab selection, booking form, real-time tracking, login/signup
- **API Layer (Express.js):** RESTful endpoints (`POST /api/rides/book`, `GET /api/users/:id`, `PUT /api/rides/:id`, `DELETE /api/rides/:id`, etc.)
- **Service Layer:** Fare calculation, ride matching, tracking logic
- **Data Access Layer (Mongoose ODM):** Schemas/models for Users, Drivers, Rides, Transactions
- **Database:** MongoDB Atlas (Users, Drivers, Rides, Transactions collections)

### Data Flow (Booking a Ride)
1. User selects pickup/drop on the React frontend
2. `POST /api/rides/book` request sent with ride details
3. Backend finds nearby drivers and processes the request
4. Ride is saved in MongoDB
5. Driver and user get real-time status updates

## 🧩 MVC Pattern

- **Model:** Mongoose schemas/models for data (Users, Admin, Cars, Bookings)
- **Controller:** Business logic between routes and models
- **View:** REST API routing layer (Express routes)

## 🗂️ ER Diagram Relationships

- **User → Ride:** One-to-Many (a user can book many rides)
- **Ride → Driver:** Many-to-One (a driver can be assigned many rides)
- **Driver → Vehicle:** One-to-One (or One-to-Many with shifts)
- **User → Payment:** via `makes` relationship

## 👥 Roles & Responsibilities

**User (Rider)**
- Register/login
- Book a cab and track ride
- View ride history and receipts

**Driver**
- Login to view assigned rides
- Accept/reject ride requests
- Update ride status (started, completed)
- View earnings and ride history

**Admin**
- Manage users and drivers
- Monitor bookings and payments
- View reports and analytics
- Add or remove vehicle categories

## ✨ Features

- User and Driver Authentication (Login/Signup)
- Cab type selection (Mini, Sedan, SUV, Bike, etc.)
- Ride history and receipt download
- Scheduled bookings
- Booking cancellation/rescheduling
- Admin dashboard with analytics (Users, Cabs, Bookings charts)

## 📁 Project Structure

```
project-root/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home, Login, Register
│   │   │   ├── Uhome, Cabs, BookCab, Mybookings, Unav
│   │   │   ├── Alogin, Aregister, Ahome, Anav
│   │   │   ├── Users, UserEdit, Bookings
│   │   │   ├── Acabs, Acabedit, Addcar
│   └── package.json
│
└── server/                 # Express backend
    ├── controllers/
    │   ├── adminController.js
    │   ├── bookingController.js
    │   ├── carController.js
    │   └── userController.js
    ├── db/
    │   └── config.js       # MongoDB connection
    ├── middlewares/
    │   ├── authMiddleware.js
    │   └── multer.js
    ├── models/
    │   ├── AdminSchema.js
    │   ├── UserSchema.js
    │   ├── CarSchema.js
    │   └── MyBookingSchema.js
    ├── routes/
    │   ├── adminRoutes.js
    │   ├── userRoutes.js
    │   ├── carRoutes.js
    │   └── bookingRoutes.js
    ├── uploads/             # Uploaded car images
    ├── server.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js and npm installed
- MongoDB (local or Atlas)

### 1. Clone the repo
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Set up the frontend
```bash
cd client
npm install
npm run dev
```
App runs at `http://localhost:5173`

### 3. Set up the backend
```bash
cd ../server
npm install
```

Create a `.env` file inside `server/`:
```
MONGO_URI=your_mongodb_connection_string
```

Start the backend:
```bash
nodemon index.js
```
Server runs at `http://localhost:8000`

## 🛠️ Tech Stack

| Layer      | Technology            |
|------------|------------------------|
| Frontend   | React.js (Vite)        |
| Backend    | Express.js / Node.js   |
| Database   | MongoDB (Atlas)        |
| ODM        | Mongoose               |
| Auth       | JWT                    |
| File Uploads | Multer               |

## 📸 Demo Screenshots

See `/screenshots` folder for UI previews: Home, Register/Login, Available Cabs, Book a Ride, My Bookings, Admin Dashboard, Users, Add Car, Car List, Edit Car.

## 📄 License

This project was built using the template:
https://github.com/Ravi-teja-777/AI-ML-and-GEN-AI-Track-Project-Template

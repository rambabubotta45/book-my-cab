# Development & Explanation — Backend

## controllers/
Handles the logic for each route, divided by feature:
- `adminController.js`: Admin auth (login/register).
- `bookingController.js`: Booking logic — book ride, fetch bookings, update/cancel.
- `carController.js`: CRUD operations for cab info.
- `userController.js`: Signup, login, get/update/delete profile.

## db/config.js
MongoDB connection setup using `mongoose.connect()`.

## middlewares/
- `authMiddleware.js`: Checks if the user/admin is authenticated using JWT.
- `multer.js`: Handles file uploads (car images).

## models/
Defines the data schemas for MongoDB:
- `AdminSchema.js`: Schema for admin users.
- `UserSchema.js`: Schema for regular users.
- `CarSchema.js`: Schema for car/cab details (name, model, image, etc.).
- `MyBookingSchema.js`: Booking schema — connects users to cars.

## routes/
Maps HTTP endpoints to controller functions:
- `adminRoutes.js`: login/register for admin.
- `userRoutes.js`: register, login, profile, list, update, delete.
- `carRoutes.js`: fetch all cars, add/edit/delete cars.
- `bookingRoutes.js`: book cab, fetch bookings, update/cancel.

## uploads/
Stores uploaded car images, used by `multer.js`.

## Entry Point – server.js
- Initializes the Express server.
- Connects to MongoDB via `db/config.js`.
- Registers middleware (`express.json()`, `cors`, static `/uploads`).
- Registers all route files.
- Listens on a configurable port (default `8000`).

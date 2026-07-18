# Technical Architecture

## 1. Client Layer (React.js)
This is the frontend – what the user sees and interacts with. Built using React.js, it includes:
- **Cab selection**: Where users choose from available cabs.
- **Booking form**: To select destination, pickup location.
- **Tracking screen**: Real-time ride tracking.
- **Login/Signup**: Authentication pages.

## 2. API Layer (Express.js)
Acts as the middleware between frontend and backend logic. Built using Express.js
(a Node.js framework). Exposes RESTful APIs like:
- `POST /api/bookings` → For booking a ride.
- `GET /api/users/:id` → Fetch user profile.
- `PUT /api/bookings/:id` → Update ride status.
- `DELETE /api/bookings/:id` → Cancel a ride, etc.

## 3. Service Layer
Contains the core business logic – it decides how things work. Responsibilities include:
- Fare calculation based on distance/time.
- Ride matching (finds the closest available driver).
- Tracking logic (updates locations and ride progress in real-time).

## 4. Data Access Layer (Mongoose ODM)
This layer uses Mongoose to communicate with the database (MongoDB). Responsibilities:
- Run queries (find, update, insert, delete).
- Define schemas and models for users, drivers, cars, rides.
- Acts as an abstraction layer over raw MongoDB commands.

## Data Flow Example (Booking a Ride)
1. User selects destination on React frontend.
2. A `POST` request is made to `/api/bookings` with ride details.
3. Backend processes the request, finds the selected cab/driver.
4. Ride is saved in MongoDB.
5. Driver and user both get updated status in real-time.

## ER Diagram

```
User --(makes)--> Payment
User --(books)--> Driver
       |
     Ride --(assigned)--> Driver --(drives)--> Vehicle
```

### User – Ride Relationship
- **Type:** One-to-Many
- One user can book multiple rides, but each ride is booked by only one user.
- Stored via `userId` foreign key on the Ride/Booking document.

### Ride – Driver Relationship (Assigned To)
- **Type:** Many-to-One
- Many rides can be assigned to one driver, but each ride is handled by only one driver.

### Driver – Vehicle Relationship
- **Type:** One-to-One (or One-to-Many with shifts)
- A driver drives one vehicle; a vehicle can optionally be used by multiple drivers.

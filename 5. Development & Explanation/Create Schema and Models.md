# Create Schema and Models

Configure the Mongoose schemas for MongoDB so data is stored in a consistent shape,
based on the ER diagram in `3. Technical Architecture`.

## AdminSchema
```js
const AdminSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
});
```

## UserSchema
```js
const UserSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
});
```

## CarSchema
```js
const carSchema = new mongoose.Schema({
    drivername: String,
    carImage: String,
    carname: String,
    cartype: String,
    price: String,
    carno: { type: String },
});
```

## MyBookingSchema
```js
const rideSchema = new mongoose.Schema({
    selectedPickupState: String,
    selectedPickupCity: String,
    selectedDropState: String,
    selectedDropCity: String,
    pickupdate: String,
    pickuptime: String,
    dropdate: String,
    droptime: String,
    drivername: String,
    fare: String,
    carname: String,
    cartype: String,
    carno: String,
    price: String,
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    userName: String,
    status: { type: String, default: 'On the Way' },
    bookeddate: { type: String, default: () => new Date().toLocaleDateString('en-IN') }
});
```

See the full, working versions in `server/models/`.

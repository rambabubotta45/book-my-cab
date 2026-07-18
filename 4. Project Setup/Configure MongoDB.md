# Configure MongoDB

## Install Mongoose
```bash
npm install mongoose
```

## Database Connection
Make sure the database is connected before performing any actions through the backend.
See `server/db/config.js`:

```js
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
}

module.exports = connectDB;
```

Set `MONGO_URI` in a `.env` file inside `server/` (see `server/.env.example`).

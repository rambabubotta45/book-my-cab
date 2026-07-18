const MyBookings = require('../models/MyBookingSchema');
const Car = require('../models/CarSchema');

// Simple fare calculator - price per km * estimated distance placeholder
const calculateFare = (pricePerKm, distanceKm = 100) => {
    return Number(pricePerKm) * distanceKm;
};

// POST /api/bookings
const bookRide = async (req, res) => {
    try {
        const {
            selectedPickupState, selectedPickupCity,
            selectedDropState, selectedDropCity,
            pickupdate, pickuptime, dropdate, droptime,
            carId, userId, userName
        } = req.body;

        const car = await Car.findById(carId);
        if (!car) return res.status(404).json({ message: 'Cab not found' });

        const fare = calculateFare(car.price);

        const booking = await MyBookings.create({
            selectedPickupState, selectedPickupCity,
            selectedDropState, selectedDropCity,
            pickupdate, pickuptime, dropdate, droptime,
            drivername: car.drivername,
            carname: car.carname,
            cartype: car.cartype,
            carno: car.carno,
            price: car.price,
            fare: String(fare),
            userId, userName,
            status: 'On the Way'
        });

        res.status(201).json({ message: 'Ride booked successfully', booking });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/bookings/user/:userId
const getUserBookings = async (req, res) => {
    try {
        const bookings = await MyBookings.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/bookings
const getAllBookings = async (req, res) => {
    try {
        const bookings = await MyBookings.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT /api/bookings/:id
const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const booking = await MyBookings.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json({ message: 'Booking updated', booking });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE /api/bookings/:id
const cancelBooking = async (req, res) => {
    try {
        const booking = await MyBookings.findByIdAndDelete(req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json({ message: 'Booking cancelled' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    bookRide,
    getUserBookings,
    getAllBookings,
    updateBookingStatus,
    cancelBooking
};

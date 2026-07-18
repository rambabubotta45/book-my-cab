const express = require('express');
const router = express.Router();
const {
    bookRide,
    getUserBookings,
    getAllBookings,
    updateBookingStatus,
    cancelBooking
} = require('../controllers/bookingController');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, bookRide);
router.get('/', authMiddleware, getAllBookings);
router.get('/user/:userId', authMiddleware, getUserBookings);
router.put('/:id', authMiddleware, updateBookingStatus);
router.delete('/:id', authMiddleware, cancelBooking);

module.exports = router;

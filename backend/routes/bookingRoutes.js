const express = require('express');
const router = express.Router();
const {
    createBooking,
    verifyBookingPayment,
    getBookings,
    getBookingById,
    getInvoice
} = require('../controllers/bookingController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', createBooking);
router.post('/verify', verifyBookingPayment);
router.get('/', protect, getBookings);
router.get('/:id', getBookingById);
router.get('/:id/invoice', getInvoice);

module.exports = router;

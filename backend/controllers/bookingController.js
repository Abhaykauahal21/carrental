const Booking = require('../models/Booking');
const Car = require('../models/Car');
const Notification = require('../models/Notification');
const { createOrder, verifyPayment } = require('../services/razorpayService');
const { sendEmail, getBookingConfirmationTemplate } = require('../services/emailService');
const { generateInvoicePDF } = require('../services/pdfService');

// @desc    Create initial booking and Razorpay order
// @route   POST /api/bookings
// @access  Public (Guest)
const createBooking = async (req, res) => {
    const {
        carId,
        customer,
        pickupLocation,
        dropLocation,
        pickupDate,
        returnDate,
        driverOption
    } = req.body;

    const car = await Car.findById(carId);
    if (!car) {
        res.status(404);
        throw new Error('Car not found');
    }

    // Basic price calculation (simplistic for now)
    const days = Math.ceil((new Date(returnDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24)) || 1;
    let totalAmount = car.pricePerDay * days;

    // Add driver fee if applicable
    if (driverOption === 'With Driver') {
        totalAmount += (500 * days); // Example driver fee
    }

    // Create Razorpay Order (Optional for Demo Mode)
    let order = { id: 'MOCK_ORDER_' + Date.now(), amount: totalAmount * 100, currency: 'INR' };
    try {
        if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
            order = await createOrder(totalAmount);
        } else {
            console.log("Razorpay keys missing, using Mock Order");
        }
    } catch (error) {
        console.warn("Razorpay Order Creation Failed, falling back to Mock Order:", error.message);
    }

    const booking = new Booking({
        car: carId,
        customer,
        pickupLocation,
        dropLocation,
        pickupDate,
        returnDate,
        driverOption,
        totalAmount,
        paidAmount: totalAmount * 0.4, // 40% advance
        razorpayOrderId: order.id
    });

    await booking.save();

    res.status(201).json({
        booking,
        razorpayOrder: order
    });
};

// @desc    Verify payment and confirm booking
// @route   POST /api/bookings/verify
// @access  Public (Guest)
const verifyBookingPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const isMockPayment = razorpay_payment_id && razorpay_payment_id.startsWith('PAYID_MOCK_');
    let isVerified = false;

    if (isMockPayment) {
        console.log("Verified via Mock Checkout Bypass");
        isVerified = true;
    } else {
        isVerified = verifyPayment({
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature
        });
    }

    if (!isVerified) {
        res.status(400);
        throw new Error('Payment verification failed');
    }

    const booking = await Booking.findOne({ razorpayOrderId: razorpay_order_id });
    if (!booking) {
        res.status(404);
        throw new Error('Booking not found');
    }

    booking.paymentStatus = 'Completed';
    booking.status = 'Confirmed';
    booking.razorpayPaymentId = razorpay_payment_id;
    await booking.save();

    const car = await Car.findById(booking.car);

    // Generate Invoice and Send Email
    try {
        const pdfBuffer = await generateInvoicePDF(booking, car);
        const emailHtml = getBookingConfirmationTemplate(booking, car);

        await sendEmail({
            to: booking.customer.email,
            subject: 'Booking Confirmation - Car Rental',
            html: emailHtml,
            attachments: [
                {
                    filename: `invoice_${booking._id}.pdf`,
                    content: pdfBuffer
                }
            ]
        });
    } catch (error) {
        console.error('Post-payment services failed:', error);
        // We don't throw here to avoid failing the payment verification response, 
        // but it should be logged or queued for retry.
    }

    // Create Admin Notification
    await Notification.create({
        type: 'New Booking',
        message: `New booking for ${car.brand} ${car.name} by ${booking.customer.name}`,
        booking: booking._id
    });

    res.json({ message: 'Payment verified and booking confirmed', booking });
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Public (with caution, but for now allows user to see their summary)
const getBookingById = async (req, res) => {
    const booking = await Booking.findById(req.params.id).populate('car');
    if (!booking) {
        res.status(404);
        throw new Error('Booking not found');
    }
    res.json(booking);
};

// @desc    Get booking invoice PDF
// @route   GET /api/bookings/:id/invoice
// @access  Public
const getInvoice = async (req, res) => {
    const booking = await Booking.findById(req.params.id).populate('car');
    if (!booking) {
        res.status(404);
        throw new Error('Booking not found');
    }

    if (booking.paymentStatus !== 'Completed') {
        res.status(400);
        throw new Error('Invoice not available for unpaid bookings');
    }

    const pdfBuffer = await generateInvoicePDF(booking, booking.car);

    res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename=invoice_${booking._id}.pdf`,
        'Content-Length': pdfBuffer.length
    });

    res.send(pdfBuffer);
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = async (req, res) => {
    const bookings = await Booking.find({}).populate('car').sort({ createdAt: -1 });
    res.json(bookings);
};

module.exports = {
    createBooking,
    verifyBookingPayment,
    getBookings,
    getBookingById,
    getInvoice
};

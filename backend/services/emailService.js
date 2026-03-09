const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

const sendEmail = async ({ to, subject, html, attachments }) => {
    const mailOptions = {
        from: `"Car Rental Service" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
        attachments
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent: %s', info.messageId);
        return info;
    } catch (error) {
        console.error('Email send failed:', error);
        throw new Error('Email delivery failed');
    }
};

const getBookingConfirmationTemplate = (booking, car) => {
    return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee;">
            <h2 style="color: #000; text-align: center;">Booking Confirmed!</h2>
            <p>Dear ${booking.customer.name},</p>
            <p>Your booking for <strong>${car.brand} ${car.name}</strong> has been successfully confirmed.</p>
            <hr />
            <h3>Booking Details:</h3>
            <p><strong>Booking ID:</strong> ${booking._id}</p>
            <p><strong>Pickup:</strong> ${booking.pickupLocation} on ${new Date(booking.pickupDate).toLocaleDateString()}</p>
            <p><strong>Return:</strong> ${booking.dropLocation} on ${new Date(booking.returnDate).toLocaleDateString()}</p>
            <p><strong>Driver Mode:</strong> ${booking.driverOption}</p>
            <p><strong>Total Amount:</strong> ₹${booking.totalAmount.toLocaleString('en-IN')}</p>
            <hr />
            <p>Your invoice is attached to this email.</p>
            <p>Thank you for choosing our service!</p>
        </div>
    `;
};

module.exports = {
    sendEmail,
    getBookingConfirmationTemplate
};

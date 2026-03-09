const Booking = require('../models/Booking');
const Car = require('../models/Car');

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
    const totalCars = await Car.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalRevenue = await Booking.aggregate([
        { $match: { paymentStatus: 'Completed' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    const recentBookings = await Booking.find({})
        .populate('car')
        .sort({ createdAt: -1 })
        .limit(5);

    res.json({
        totalCars,
        totalBookings,
        totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
        recentBookings
    });
};

module.exports = {
    getDashboardStats
};

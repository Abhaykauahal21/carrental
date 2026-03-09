const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// @desc    Auth admin & get token
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = async (req, res) => {
    const { username, password } = req.body;

    console.log(`Login attempt for: ${username}`);
    const admin = await Admin.findOne({ username: username.toLowerCase() }).select('+password');

    if (admin && (await admin.matchPassword(password))) {
        console.log('Login successful');
        res.json({
            _id: admin._id,
            username: admin.username,
            email: admin.email,
            token: generateToken(admin._id),
        });
    } else {
        console.log('Login failed: Invalid credentials');
        res.status(401);
        throw new Error('Invalid username or password');
    }
};

// @desc    Get admin profile
// @route   GET /api/admin/profile
// @access  Private
const getAdminProfile = async (req, res) => {
    const admin = await Admin.findById(req.admin._id);

    if (admin) {
        res.json({
            _id: admin._id,
            username: admin.username,
            email: admin.email,
        });
    } else {
        res.status(404);
        throw new Error('Admin not found');
    }
};

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

module.exports = {
    loginAdmin,
    getAdminProfile,
};

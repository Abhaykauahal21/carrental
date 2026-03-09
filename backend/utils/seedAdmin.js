require('dotenv').config();
const connectDB = require('../config/db');
const Admin = require('../models/Admin');

const seedAdmin = async () => {
    try {
        await connectDB();

        // Delete existing admin to ensure fresh credentials
        await Admin.deleteOne({ username: 'admin' });
        console.log('Existing admin deleted');

        const admin = new Admin({
            username: 'admin',
            email: 'admin@carrental.com',
            password: 'adminpassword123' // User should change this
        });

        await admin.save();
        console.log('Admin seeded successfully');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedAdmin();

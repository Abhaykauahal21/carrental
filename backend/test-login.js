require('dotenv').config();
const connectDB = require('./config/db');
const Admin = require('./models/Admin');

const testLogin = async () => {
    try {
        await connectDB();
        const username = 'admin';
        const password = 'adminpassword123';

        const admin = await Admin.findOne({ username }).select('+password');
        if (!admin) {
            console.log('Admin user not found in database');
            process.exit(1);
        }

        const isMatch = await admin.matchPassword(password);
        console.log(`Password match for ${username}: ${isMatch}`);

        process.exit(0);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

testLogin();

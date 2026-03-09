const mongoose = require('mongoose');
require('dotenv').config();

const carSchema = new mongoose.Schema({
    name: String,
    brand: String,
    images: [String],
}, { strict: false });

const Car = mongoose.model('Car', carSchema);

async function checkCars() {
    try {
        const uri = process.env.MONGODB_URI;
        if (!uri) {
            console.error('MONGODB_URI not found in env');
            process.exit(1);
        }
        await mongoose.connect(uri);
        const cars = await Car.find({});
        console.log(JSON.stringify(cars, null, 2));
        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkCars();

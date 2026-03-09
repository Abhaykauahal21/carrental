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
        await mongoose.connect(uri);
        const cars = await Car.find({ name: /Scorpio/i });
        console.log("DUMP_START");
        cars.forEach(car => {
            console.log(`NAME: ${car.name}`);
            console.log(`IMAGES: ${JSON.stringify(car.images)}`);
        });
        console.log("DUMP_END");
        await mongoose.disconnect();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

checkCars();

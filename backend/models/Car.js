const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Car name is required'],
        trim: true
    },
    brand: {
        type: String,
        required: [true, 'Brand is required'],
        trim: true
    },
    images: {
        type: [String],
        required: [true, 'At least one image is required']
    },
    pricePerDay: {
        type: Number,
        required: [true, 'Price per day is required']
    },
    transmission: {
        type: String,
        enum: ['Automatic', 'Manual', '6 Speed'],
        required: [true, 'Transmission type is required']
    },
    fuelType: {
        type: String,
        enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'],
        required: [true, 'Fuel type is required']
    },
    seats: {
        type: Number,
        required: [true, 'Seating capacity is required']
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    category: {
        type: String,
        enum: ['Luxury', 'Sport', 'SUV', 'Electric', 'Van', 'Hatchback', 'Sedan'],
        required: [true, 'Category is required']
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    features: {
        type: [String],
        default: []
    }
}, { timestamps: true });

module.exports = mongoose.model('Car', CarSchema);

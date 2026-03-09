require('dotenv').config();
const connectDB = require('../config/db');
const Car = require('../models/Car');

const cars = [
    {
        name: "911 Carrera S",
        brand: "Porsche",
        category: "Sport",
        pricePerDay: 85000,
        fuelType: "Petrol",
        transmission: "Automatic",
        seats: 2,
        images: ["https://images.unsplash.com/photo-1503376780353-7e6692767b70"],
        description: "The definitive sports car. Experience the legendary performance and precision of the Porsche 911.",
        isAvailable: true,
        features: ["Sport Mode", "Bose Sound System", "Adaptive Suspension", "Leather Interior"]
    },
    {
        name: "S-Class",
        brand: "Mercedes-Benz",
        category: "Luxury",
        pricePerDay: 55000,
        fuelType: "Diesel",
        transmission: "Automatic",
        seats: 5,
        images: ["https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8"],
        description: "The pinnacle of automotive luxury. Arrive in style and comfort with the flagship Mercedes-Benz sedan.",
        isAvailable: true,
        features: ["Massage Seats", "Ambient Lighting", "Burmester Audio", "Rear Seat Entertainment"]
    },
    {
        name: "Defender 110",
        brand: "Land Rover",
        category: "SUV",
        pricePerDay: 40000,
        fuelType: "Diesel",
        transmission: "Automatic",
        seats: 7,
        images: ["https://images.unsplash.com/photo-1541899481282-d53bffe3c35d"],
        description: "Unstoppable capability. The new Defender is as comfortable on the city streets as it is in the wild.",
        isAvailable: true,
        features: ["4WD", "Air Suspension", "360 Camera", "Off-road Tires"]
    },
    {
        name: "Model S Plaid",
        brand: "Tesla",
        category: "Electric",
        pricePerDay: 65000,
        fuelType: "Electric",
        transmission: "Automatic",
        seats: 5,
        images: ["https://images.unsplash.com/photo-1560958089-b8a1929cea89"],
        description: "The fastest accelerating production car. Modern luxury meets bleeding-edge electric performance.",
        isAvailable: true,
        features: ["Autopilot", "Ludicrous Mode", "Large Touchscreen", "Glass Roof"]
    },
    {
        name: "A8 L",
        brand: "Audi",
        category: "Luxury",
        pricePerDay: 48000,
        fuelType: "Petrol",
        transmission: "Automatic",
        seats: 5,
        images: ["https://images.unsplash.com/photo-1541348263662-e0c8de4259ba"],
        description: "Sophisticated engineering and timeless design. The Audi A8 L offers a serene environment for business or pleasure.",
        isAvailable: true,
        features: ["Quattro AWD", "Virtual Cockpit", "Matrix LED", "Soft Close Doors"]
    },
    {
        name: "X7 M60i",
        brand: "BMW",
        category: "SUV",
        pricePerDay: 52000,
        fuelType: "Petrol",
        transmission: "Automatic",
        seats: 7,
        images: ["https://images.unsplash.com/photo-1555215695-3004980ad54e"],
        description: "The largest and most luxurious BMW SUV. Perfect for family trips in ultimate comfort.",
        isAvailable: true,
        features: ["M Sport Package", "Panoramic Roof", "Harman Kardon", "Gesture Control"]
    }
];

const seedCars = async () => {
    try {
        await connectDB();
        await Car.deleteMany(); // Clear existing cars
        await Car.insertMany(cars);
        console.log('Cars seeded successfully');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedCars();

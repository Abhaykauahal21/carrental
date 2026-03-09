const Car = require('../models/Car');
const { uploadToCloudinary } = require('../utils/cloudinary');
const fs = require('fs');
const path = require('path');

// @desc    Get all cars
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res) => {
    const cars = await Car.find({});
    res.json(cars);
};

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
const getCarById = async (req, res) => {
    const car = await Car.findById(req.params.id);

    if (car) {
        res.json(car);
    } else {
        res.status(404);
        throw new Error('Car not found');
    }
};

// @desc    Create a car
// @route   POST /api/cars
// @access  Private/Admin
const createCar = async (req, res) => {
    const {
        name,
        brand,
        pricePerDay,
        transmission,
        fuelType,
        seats,
        description,
        category,
        features
    } = req.body;

    let imageUrls = [];
    if (req.files && req.files.length > 0) {
        for (const file of req.files) {
            const url = await uploadToCloudinary(file.path);
            imageUrls.push(url);
            // Delete local file after upload
            if (fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
            }
        }
    }

    const car = new Car({
        name,
        brand,
        images: imageUrls,
        pricePerDay,
        transmission,
        fuelType,
        seats,
        description,
        category,
        isAvailable: req.body.availability === 'true',
        features: features ? JSON.parse(features) : []
    });

    const createdCar = await car.save();
    res.status(201).json(createdCar);
};

// @desc    Update a car
// @route   PATCH /api/cars/:id
// @access  Private/Admin
const updateCar = async (req, res) => {
    const {
        name,
        brand,
        pricePerDay,
        transmission,
        fuelType,
        seats,
        description,
        category,
        isAvailable,
        features
    } = req.body;

    const car = await Car.findById(req.params.id);

    if (car) {
        car.name = name || car.name;
        car.brand = brand || car.brand;
        car.pricePerDay = pricePerDay || car.pricePerDay;
        car.transmission = transmission || car.transmission;
        car.fuelType = fuelType || car.fuelType;
        car.seats = seats || car.seats;
        car.description = description || car.description;
        car.category = category || car.category;
        car.isAvailable = isAvailable !== undefined ? isAvailable : car.isAvailable;
        car.features = features ? JSON.parse(features) : car.features;

        if (req.files && req.files.length > 0) {
            let imageUrls = [];
            for (const file of req.files) {
                const url = await uploadToCloudinary(file.path);
                imageUrls.push(url);
                // Delete local file
                if (fs.existsSync(file.path)) {
                    fs.unlinkSync(file.path);
                }
            }
            car.images = imageUrls;
        }

        const updatedCar = await car.save();
        res.json(updatedCar);
    } else {
        res.status(404);
        throw new Error('Car not found');
    }
};

// @desc    Delete a car
// @route   DELETE /api/cars/:id
// @access  Private/Admin
const deleteCar = async (req, res) => {
    const car = await Car.findById(req.params.id);

    if (car) {
        await car.deleteOne();
        res.json({ message: 'Car removed' });
    } else {
        res.status(404);
        throw new Error('Car not found');
    }
};

module.exports = {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar,
};

const Car = require('../models/CarSchema');

// POST /api/cars
const addCar = async (req, res) => {
    try {
        const { drivername, carname, cartype, price, carno } = req.body;
        const carImage = req.file ? `/uploads/${req.file.filename}` : '';

        const car = await Car.create({ drivername, carname, cartype, price, carno, carImage });
        res.status(201).json({ message: 'Car added successfully', car });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/cars
const getAllCars = async (req, res) => {
    try {
        const cars = await Car.find();
        res.json(cars);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/cars/:id
const getCarById = async (req, res) => {
    try {
        const car = await Car.findById(req.params.id);
        if (!car) return res.status(404).json({ message: 'Car not found' });
        res.json(car);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// PUT /api/cars/:id
const updateCar = async (req, res) => {
    try {
        const { drivername, carname, cartype, price, carno } = req.body;
        const updateData = { drivername, carname, cartype, price, carno };

        if (req.file) {
            updateData.carImage = `/uploads/${req.file.filename}`;
        }

        const car = await Car.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!car) return res.status(404).json({ message: 'Car not found' });
        res.json({ message: 'Car updated successfully', car });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE /api/cars/:id
const deleteCar = async (req, res) => {
    try {
        const car = await Car.findByIdAndDelete(req.params.id);
        if (!car) return res.status(404).json({ message: 'Car not found' });
        res.json({ message: 'Car deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { addCar, getAllCars, getCarById, updateCar, deleteCar };

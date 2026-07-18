const express = require('express');
const router = express.Router();
const { addCar, getAllCars, getCarById, updateCar, deleteCar } = require('../controllers/carController');
const upload = require('../middlewares/multer');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.get('/', getAllCars);
router.get('/:id', getCarById);
router.post('/', authMiddleware, upload.single('carImage'), addCar);
router.put('/:id', authMiddleware, upload.single('carImage'), updateCar);
router.delete('/:id', authMiddleware, deleteCar);

module.exports = router;

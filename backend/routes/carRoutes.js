const express = require('express');
const router = express.Router();
const {
    getCars,
    getCarById,
    createCar,
    updateCar,
    deleteCar,
} = require('../controllers/carController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/', getCars);
router.get('/:id', getCarById);

router.post('/', protect, upload.array('images', 5), createCar);
router.patch('/:id', protect, upload.array('images', 5), updateCar);
router.delete('/:id', protect, deleteCar);

module.exports = router;

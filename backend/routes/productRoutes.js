const express = require('express');
const router = express.Router();
const { getProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { protect, roleAccess } = require('../middleware/authMiddleware');

router.get('/', protect, getProducts);
router.post('/', protect, roleAccess('admin', 'inventory'), createProduct);
router.put('/:id', protect, roleAccess('admin', 'inventory'), updateProduct);
router.delete('/:id', protect, roleAccess('admin'), deleteProduct);

module.exports = router;
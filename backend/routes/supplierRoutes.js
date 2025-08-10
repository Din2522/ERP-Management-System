const express = require('express');
const router = express.Router();
const { getSuppliers, createSupplier, updateSupplier, deleteSupplier } = require('../controllers/supplierController');
const { protect, roleAccess } = require('../middleware/authMiddleware');

router.get('/', protect, getSuppliers);
router.post('/', protect, roleAccess('admin', 'purchase'), createSupplier);
router.put('/:id', protect, roleAccess('admin', 'purchase'), updateSupplier);
router.delete('/:id', protect, roleAccess('admin'), deleteSupplier);

module.exports = router;


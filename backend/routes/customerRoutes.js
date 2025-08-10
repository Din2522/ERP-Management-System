const express = require('express');
const router = express.Router();
const { getCustomers, createCustomer, updateCustomer, deleteCustomer } = require('../controllers/customerController');
const { protect, roleAccess } = require('../middleware/authMiddleware');

router.get('/', protect, getCustomers);
router.post('/', protect, roleAccess('admin', 'sales'), createCustomer);
router.put('/:id', protect, roleAccess('admin', 'sales'), updateCustomer);
router.delete('/:id', protect, roleAccess('admin'), deleteCustomer);

module.exports = router;
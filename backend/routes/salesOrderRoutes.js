const express = require('express');
const router = express.Router();
const { getSalesOrders, createSalesOrder, updateSalesOrder } = require('../controllers/salesOrderController');
const { protect, roleAccess } = require('../middleware/authMiddleware');

router.get('/', protect, roleAccess('admin', 'sales'), getSalesOrders);
router.post('/', protect, roleAccess('admin', 'sales'), createSalesOrder);
router.put('/:id', protect, roleAccess('admin', 'sales'), updateSalesOrder);

module.exports = router;
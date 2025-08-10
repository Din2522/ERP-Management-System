const express = require('express');
const router = express.Router();
const { getPurchaseOrders, createPurchaseOrder, updatePurchaseOrder } = require('../controllers/purchaseOrderController');
const { protect, roleAccess } = require('../middleware/authMiddleware');

router.get('/', protect, roleAccess('admin', 'purchase'), getPurchaseOrders);
router.post('/', protect, roleAccess('admin', 'purchase'), createPurchaseOrder);
router.put('/:id', protect, roleAccess('admin', 'purchase'), updatePurchaseOrder);

module.exports = router;
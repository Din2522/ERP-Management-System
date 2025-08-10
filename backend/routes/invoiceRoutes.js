const express = require('express');
const router = express.Router();
const { createInvoice, getInvoices } = require('../controllers/invoiceController');
const { protect, roleAccess } = require('../middleware/authMiddleware');

router.post('/', protect, roleAccess('admin', 'sales'), createInvoice);
router.get('/', protect, getInvoices);

module.exports = router;
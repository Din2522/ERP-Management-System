const express = require('express');
const router = express.Router();
const { getGRNs, createGRN, updateGRN, deleteGRN } = require('../controllers/grnController');
const { protect, roleAccess } = require('../middleware/authMiddleware');

router.get('/', protect, getGRNs);
router.post('/', protect, roleAccess('admin', 'purchase'), createGRN);
router.put('/:id', protect, roleAccess('admin', 'purchase'), updateGRN);
router.delete('/:id', protect, roleAccess('admin'), deleteGRN);

module.exports = router;


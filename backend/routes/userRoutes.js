const express = require('express');
const router = express.Router();
const { register, login, getUsers } = require('../controllers/userController');
const { protect, roleAccess } = require('../middleware/authMiddleware');

router.post('/register', protect, roleAccess('admin'), register);
router.post('/login', login);
router.get('/', protect, roleAccess('admin'), getUsers);

module.exports = router;
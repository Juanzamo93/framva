const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');
const injectContext = require('../middleware/injectContext');
const clearContext = require('../middleware/clearContext');

// POST /api/auth/login
router.post('/login', authController.login);

// POST /api/auth/register
router.post('/register', authController.register);

// GET /api/auth/me (Protegido con authMiddleware)
router.get('/me', authMiddleware, authController.me);

// POST /api/auth/logout
router.post('/logout', authController.logout);

module.exports = router;

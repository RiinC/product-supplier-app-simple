const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { ensureGuest, ensureAuth } = require('../middleware/auth');

// Register
router.get('/register', ensureGuest, authController.getRegister);
router.post('/register', ensureGuest, authController.postRegister);

// Login
router.get('/login', ensureGuest, authController.getLogin);
router.post('/login', ensureGuest, authController.postLogin);

// Forgot Password
router.get('/forgot', ensureGuest, authController.getForgot);
router.post('/forgot', ensureGuest, authController.postForgot);

// Logout
router.get('/logout', ensureAuth, authController.logout);

module.exports = router;

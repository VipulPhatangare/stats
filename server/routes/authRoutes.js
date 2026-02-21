const express = require('express');
const router = express.Router();
const {
  googleAuth,
  googleCallback,
  getCurrentUser,
  logout
} = require('../controllers/authController');
const authenticate = require('../middleware/auth');

// @route   GET /auth/google
// @desc    Get Google OAuth URL
// @access  Public
router.get('/google', googleAuth);

// @route   GET /auth/callback
// @desc    Handle Google OAuth callback
// @access  Public
router.get('/callback', googleCallback);

// @route   GET /auth/user
// @desc    Get current user
// @access  Private
router.get('/user', authenticate, getCurrentUser);

// @route   POST /auth/logout
// @desc    Logout user
// @access  Private
router.post('/logout', authenticate, logout);

module.exports = router;

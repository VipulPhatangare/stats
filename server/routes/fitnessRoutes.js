const express = require('express');
const router = express.Router();
const {
  getSteps,
  getHeartRate,
  getSleep,
  getCalories,
  getBloodOxygen,
  getAllFitnessData
} = require('../controllers/fitnessController');
const authenticate = require('../middleware/auth');

// All routes are protected
router.use(authenticate);

// @route   GET /api/steps
// @desc    Get step count
// @access  Private
router.get('/steps', getSteps);

// @route   GET /api/heartrate
// @desc    Get heart rate data
// @access  Private
router.get('/heartrate', getHeartRate);

// @route   GET /api/sleep
// @desc    Get sleep data
// @access  Private
router.get('/sleep', getSleep);

// @route   GET /api/calories
// @desc    Get calories burned
// @access  Private
router.get('/calories', getCalories);

// @route   GET /api/bloodoxygen
// @desc    Get blood oxygen (SpO2) data
// @access  Private
router.get('/bloodoxygen', getBloodOxygen);

// @route   GET /api/all
// @desc    Get all fitness data
// @access  Private
router.get('/all', getAllFitnessData);

module.exports = router;

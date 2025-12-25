const express = require('express');
const {
  register,
  login,
  getMe,
  updateProfile,
  logout,
} = require('../controllers/authController');
const { auth } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const {
  validate,
  registerSchema,
  loginSchema,
  updateProfileSchema,
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);

// Protected routes
router.use(auth); // Apply auth middleware to all routes below

router.get('/me', getMe);
router.put('/profile', validate(updateProfileSchema), updateProfile);
router.post('/logout', logout);

module.exports = router;

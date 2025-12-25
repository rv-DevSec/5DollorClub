const express = require('express');
const {
  submitContact,
  getContacts,
  getContact,
  updateContactStatus,
  deleteContact,
} = require('../controllers/contactController');
const { auth, admin } = require('../middleware/auth');
const { contactLimiter } = require('../middleware/rateLimiter');
const { validate, contactSchema } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.post('/', contactLimiter, validate(contactSchema), submitContact);

// Protected routes (Admin only)
router.use(auth, admin); // Apply auth and admin middleware to all routes below

router.get('/', getContacts);
router.get('/:id', getContact);
router.put('/:id', updateContactStatus);
router.delete('/:id', deleteContact);

module.exports = router;

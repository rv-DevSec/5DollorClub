const express = require('express');
const {
  getTeamMembers,
  getTeamMember,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} = require('../controllers/teamController');
const { auth, admin } = require('../middleware/auth');
const {
  validate,
  createTeamMemberSchema,
  updateTeamMemberSchema,
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', getTeamMembers);
router.get('/:id', getTeamMember);

// Protected routes (Admin only)
router.use(auth, admin); // Apply auth and admin middleware to all routes below

router.post('/', validate(createTeamMemberSchema), createTeamMember);
router.put('/:id', validate(updateTeamMemberSchema), updateTeamMember);
router.delete('/:id', deleteTeamMember);

module.exports = router;

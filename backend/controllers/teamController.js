const TeamMember = require('../models/TeamMember');

// @desc    Get all team members
// @route   GET /api/v1/team
// @access  Public
const getTeamMembers = async (req, res, next) => {
  try {
    const members = await TeamMember.find({ isActive: true })
      .sort({ order: 1, createdAt: 1 });

    res.json({
      success: true,
      count: members.length,
      data: members,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single team member
// @route   GET /api/v1/team/:id
// @access  Public
const getTeamMember = async (req, res, next) => {
  try {
    const member = await TeamMember.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        error: {
          code: 'MEMBER_NOT_FOUND',
          message: 'Team member not found.',
        },
      });
    }

    res.json({
      success: true,
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create team member
// @route   POST /api/v1/team
// @access  Private/Admin
const createTeamMember = async (req, res, next) => {
  try {
    const member = await TeamMember.create(req.body);

    res.status(201).json({
      success: true,
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update team member
// @route   PUT /api/v1/team/:id
// @access  Private/Admin
const updateTeamMember = async (req, res, next) => {
  try {
    let member = await TeamMember.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        error: {
          code: 'MEMBER_NOT_FOUND',
          message: 'Team member not found.',
        },
      });
    }

    member = await TeamMember.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: member,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete team member
// @route   DELETE /api/v1/team/:id
// @access  Private/Admin
const deleteTeamMember = async (req, res, next) => {
  try {
    const member = await TeamMember.findById(req.params.id);

    if (!member) {
      return res.status(404).json({
        error: {
          code: 'MEMBER_NOT_FOUND',
          message: 'Team member not found.',
        },
      });
    }

    await TeamMember.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Team member deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTeamMembers,
  getTeamMember,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
};

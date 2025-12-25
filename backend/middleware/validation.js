const Joi = require('joi');

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: error.details[0].message,
          details: error.details,
        },
      });
    }
    next();
  };
};

// User validation schemas
const registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().email().lowercase().trim().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().trim().required(),
  password: Joi.string().required(),
});

const updateProfileSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50),
  email: Joi.string().email().lowercase().trim(),
});

// Post validation schemas
const createPostSchema = Joi.object({
  title: Joi.string().trim().min(5).max(100).required(),
  excerpt: Joi.string().trim().min(10).max(200).required(),
  content: Joi.string().min(50).required(),
  tags: Joi.array().items(Joi.string().trim()),
  isPublished: Joi.boolean(),
  isPopular: Joi.boolean(),
});

const updatePostSchema = Joi.object({
  title: Joi.string().trim().min(5).max(100),
  excerpt: Joi.string().trim().min(10).max(200),
  content: Joi.string().min(50),
  tags: Joi.array().items(Joi.string().trim()),
  isPublished: Joi.boolean(),
  isPopular: Joi.boolean(),
});

// Team member validation schemas
const createTeamMemberSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required(),
  role: Joi.string().trim().min(2).max(100).required(),
  bio: Joi.string().trim().max(500),
  order: Joi.number().integer().min(0),
  socialLinks: Joi.object({
    twitter: Joi.string().uri(),
    linkedin: Joi.string().uri(),
    github: Joi.string().uri(),
  }),
});

const updateTeamMemberSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50),
  role: Joi.string().trim().min(2).max(100),
  bio: Joi.string().trim().max(500),
  order: Joi.number().integer().min(0),
  isActive: Joi.boolean(),
  socialLinks: Joi.object({
    twitter: Joi.string().uri(),
    linkedin: Joi.string().uri(),
    github: Joi.string().uri(),
  }),
});

// Contact validation schema
const contactSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required(),
  email: Joi.string().email().lowercase().trim().required(),
  subject: Joi.string().trim().min(5).max(100).required(),
  message: Joi.string().trim().min(10).max(1000).required(),
});

module.exports = {
  validate,
  registerSchema,
  loginSchema,
  updateProfileSchema,
  createPostSchema,
  updatePostSchema,
  createTeamMemberSchema,
  updateTeamMemberSchema,
  contactSchema,
};

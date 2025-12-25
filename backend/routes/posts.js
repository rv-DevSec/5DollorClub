const express = require('express');
const {
  getPosts,
  getPopularPosts,
  getLatestPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const { auth, admin } = require('../middleware/auth');
const {
  validate,
  createPostSchema,
  updatePostSchema,
} = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', getPosts);
router.get('/popular', getPopularPosts);
router.get('/latest', getLatestPosts);
router.get('/:id', getPost);

// Protected routes (Admin only)
router.use(auth, admin); // Apply auth and admin middleware to all routes below

router.post('/', validate(createPostSchema), createPost);
router.put('/:id', validate(updatePostSchema), updatePost);
router.delete('/:id', deletePost);

module.exports = router;

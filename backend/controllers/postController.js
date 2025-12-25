const Post = require('../models/Post');

// @desc    Get all posts
// @route   GET /api/v1/posts
// @access  Public
const getPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 12;
    const search = req.query.search || '';
    const sort = req.query.sort || 'createdAt';
    const order = req.query.order || 'desc';

    // Build query
    let query = { isPublished: true };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { excerpt: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ];
    }

    // Build sort object
    const sortObj = {};
    sortObj[sort] = order === 'desc' ? -1 : 1;

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const posts = await Post.find(query)
      .populate('author', 'name avatar')
      .sort(sortObj)
      .limit(limit)
      .skip(startIndex);

    const total = await Post.countDocuments(query);

    // Pagination info
    const pagination = {};
    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit,
      };
    }
    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit,
      };
    }

    res.json({
      success: true,
      count: posts.length,
      pagination,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get popular posts
// @route   GET /api/v1/posts/popular
// @access  Public
const getPopularPosts = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 6;

    const posts = await Post.find({ 
      isPublished: true, 
      isPopular: true 
    })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get latest posts
// @route   GET /api/v1/posts/latest
// @access  Public
const getLatestPosts = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 6;

    const posts = await Post.find({ isPublished: true })
      .populate('author', 'name avatar')
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single post
// @route   GET /api/v1/posts/:id
// @access  Public
const getPost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'name avatar');

    if (!post) {
      return res.status(404).json({
        error: {
          code: 'POST_NOT_FOUND',
          message: 'Post not found.',
        },
      });
    }

    // Increment views
    await post.incrementViews();

    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new post
// @route   POST /api/v1/posts
// @access  Private/Admin
const createPost = async (req, res, next) => {
  try {
    const post = await Post.create({
      ...req.body,
      author: req.user._id,
    });

    await post.populate('author', 'name avatar');

    res.status(201).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update post
// @route   PUT /api/v1/posts/:id
// @access  Private/Admin
const updatePost = async (req, res, next) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        error: {
          code: 'POST_NOT_FOUND',
          message: 'Post not found.',
        },
      });
    }

    post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('author', 'name avatar');

    res.json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete post
// @route   DELETE /api/v1/posts/:id
// @access  Private/Admin
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        error: {
          code: 'POST_NOT_FOUND',
          message: 'Post not found.',
        },
      });
    }

    await Post.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Post deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPosts,
  getPopularPosts,
  getLatestPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
};

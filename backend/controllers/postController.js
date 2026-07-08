const Post = require('../models/Post');
const User = require('../models/User');

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('authorId', 'name email').sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('authorId', 'name');
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createPost = async (req, res) => {
  try {
    // Attempt to use logged-in user if available, fallback to first user
    let authorId = req.user ? req.user.id : req.body.authorId;
    if (!authorId) {
      const firstUser = await User.findOne();
      if (!firstUser) return res.status(400).json({ error: 'No users exist. Please seed users first.' });
      authorId = firstUser._id;
    }

    const post = new Post({ ...req.body, authorId });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { getPosts, getPostById, createPost };

const Post = require('../models/Post');
const Backlink = require('../models/Backlink');
const User = require('../models/User');

const getStats = async (req, res) => {
  try {
    const totalPosts = await Post.countDocuments();
    const published = await Post.countDocuments({ status: 'Published' });
    const drafts = await Post.countDocuments({ status: 'Draft' });
    const pendingReview = await Post.countDocuments({ status: 'In Review' });
    
    const liveBacklinks = await Backlink.countDocuments({ status: 'Live' });
    const lostBacklinks = await Backlink.countDocuments({ status: 'Lost' });
    
    const totalUsers = await User.countDocuments();

    res.json({
      totalPosts,
      published,
      drafts,
      pendingReview,
      liveBacklinks,
      lostBacklinks,
      totalUsers
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getStats };

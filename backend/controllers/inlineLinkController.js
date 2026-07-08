const InlineLink = require('../models/InlineLink');

const getLinksByPostId = async (req, res) => {
  try {
    const links = await InlineLink.find({ postId: req.params.postId }).sort({ createdAt: -1 });
    res.json(links);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createLink = async (req, res) => {
  try {
    const link = new InlineLink(req.body);
    await link.save();
    res.status(201).json(link);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteLink = async (req, res) => {
  try {
    await InlineLink.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getLinksByPostId, createLink, deleteLink };

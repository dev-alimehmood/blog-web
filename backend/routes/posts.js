const express = require('express');
const router = express.Router();
const { getPosts, getPostById, createPost } = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getPosts).post(protect, createPost);
router.route('/:id').get(getPostById);

module.exports = router;

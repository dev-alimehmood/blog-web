const express = require('express');
const router = express.Router();
const { getLinksByPostId, createLink, deleteLink } = require('../controllers/inlineLinkController');
const { protect } = require('../middleware/authMiddleware');

router.route('/post/:postId').get(getLinksByPostId);
router.route('/').post(protect, createLink);
router.route('/:id').delete(protect, deleteLink);

module.exports = router;

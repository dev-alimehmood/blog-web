const mongoose = require('mongoose');

const InlineLinkSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
  anchorText: { type: String, required: true },
  targetUrl: { type: String, required: true },
  linkCategory: { type: String, enum: ['internal', 'external', 'client_backlink'], required: true },
  relNofollow: { type: Boolean, default: false },
  relSponsored: { type: Boolean, default: false },
  relUgc: { type: Boolean, default: false },
  openInNewTab: { type: Boolean, default: false },
  titleAttribute: { type: String },
  notes: { type: String },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('InlineLink', InlineLinkSchema);

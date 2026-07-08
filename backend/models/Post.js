const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  excerpt: { type: String },
  content: { type: String, required: true },
  status: { type: String, enum: ['Draft', 'In Review', 'Published'], default: 'Draft' },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String },
  views: { type: Number, default: 0 },
  imageUrl: { type: String },
  seoTitle: { type: String },
  seoDescription: { type: String },
  seoKeywords: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Post', PostSchema);

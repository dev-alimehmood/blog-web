const mongoose = require('mongoose');

const BacklinkSchema = new mongoose.Schema({
  targetUrl: { type: String, required: true }, // The URL on our blog being linked to
  targetTitle: { type: String }, // Title of our post
  sourceDomain: { type: String, required: true }, // Domain linking to us
  sourceUrl: { type: String, required: true }, // Exact URL linking to us
  status: { type: String, enum: ['Live', 'Planned', 'Lost', 'Contacted'], default: 'Planned' },
  type: { type: String, enum: ['Dofollow', 'Nofollow', 'Sponsored'], default: 'Dofollow' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Who is managing this outreach
}, { timestamps: true });

module.exports = mongoose.model('Backlink', BacklinkSchema);

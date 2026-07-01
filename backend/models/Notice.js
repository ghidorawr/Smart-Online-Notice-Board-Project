const mongoose = require('mongoose');

const NoticeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  authorName: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['General', 'Exam', 'Event', 'Emergency'],
    default: 'General',
  },
  departments: {
    type: [String],
    default: ['General'],
  },
  images: [{
    type: String
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  expiresAt: {
    type: Date,
    default: null,
  }
});

// Configure TTL index enabling Mongoose to passively delete Expired nodes natively
NoticeSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Notice', NoticeSchema);

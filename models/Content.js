const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['text', 'html', 'image', 'contact'],
    default: 'text'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Content', contentSchema);

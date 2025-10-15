const express = require('express');
const { body, validationResult } = require('express-validator');
const Content = require('../models/Content');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/content
// @desc    Get all content
// @access  Public
router.get('/', async (req, res) => {
  try {
    const content = await Content.find();
    const contentMap = {};
    content.forEach(item => {
      contentMap[item.key] = item;
    });
    res.json(contentMap);
  } catch (error) {
    console.error('Get content error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/content/:key
// @desc    Get content by key
// @access  Public
router.get('/:key', async (req, res) => {
  try {
    const content = await Content.findOne({ key: req.params.key });
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }
    res.json(content);
  } catch (error) {
    console.error('Get content by key error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/content
// @desc    Create or update content
// @access  Private
router.post('/', auth, [
  body('key').notEmpty().trim(),
  body('title').notEmpty().trim(),
  body('content').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { key, title, content, type } = req.body;

    const contentData = {
      key,
      title,
      content,
      type: type || 'text'
    };

    const existingContent = await Content.findOne({ key });
    
    if (existingContent) {
      // Update existing content
      const updatedContent = await Content.findByIdAndUpdate(
        existingContent._id,
        contentData,
        { new: true, runValidators: true }
      );
      res.json(updatedContent);
    } else {
      // Create new content
      const newContent = new Content(contentData);
      await newContent.save();
      res.status(201).json(newContent);
    }
  } catch (error) {
    console.error('Create/update content error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/content/:id
// @desc    Update content by ID
// @access  Private
router.put('/:id', auth, [
  body('title').notEmpty().trim(),
  body('content').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, content, type } = req.body;

    const contentData = {
      title,
      content,
      type: type || 'text'
    };

    const updatedContent = await Content.findByIdAndUpdate(
      req.params.id,
      contentData,
      { new: true, runValidators: true }
    );

    if (!updatedContent) {
      return res.status(404).json({ message: 'Content not found' });
    }

    res.json(updatedContent);
  } catch (error) {
    console.error('Update content error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/content/:id
// @desc    Delete content
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const content = await Content.findByIdAndDelete(req.params.id);
    if (!content) {
      return res.status(404).json({ message: 'Content not found' });
    }
    res.json({ message: 'Content deleted successfully' });
  } catch (error) {
    console.error('Delete content error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

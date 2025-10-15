const express = require('express');
const { body, validationResult } = require('express-validator');
const Page = require('../models/Page');
const { auth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/pages
// @desc    Get all published pages
// @access  Public
router.get('/', async (req, res) => {
  try {
    const pages = await Page.find({ isPublished: true })
      .sort({ order: 1, createdAt: -1 });
    res.json(pages);
  } catch (error) {
    console.error('Get pages error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/pages/admin
// @desc    Get all pages for admin
// @access  Private
router.get('/admin', auth, async (req, res) => {
  try {
    const pages = await Page.find().sort({ order: 1, createdAt: -1 });
    res.json(pages);
  } catch (error) {
    console.error('Get pages admin error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/pages/:slug
// @desc    Get page by slug
// @access  Public
router.get('/:slug', async (req, res) => {
  try {
    const page = await Page.findOne({ 
      slug: req.params.slug, 
      isPublished: true 
    });
    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }
    res.json(page);
  } catch (error) {
    console.error('Get page by slug error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/pages
// @desc    Create new page
// @access  Private
router.post('/', auth, [
  body('title').notEmpty().trim(),
  body('slug').notEmpty().trim(),
  body('content').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, slug, content, metaDescription, isPublished, order } = req.body;

    // Check if slug already exists
    const existingPage = await Page.findOne({ slug });
    if (existingPage) {
      return res.status(400).json({ message: 'Page with this slug already exists' });
    }

    const page = new Page({
      title,
      slug,
      content,
      metaDescription,
      isPublished: isPublished || false,
      order: order || 0
    });

    await page.save();
    res.status(201).json(page);
  } catch (error) {
    console.error('Create page error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/pages/:id
// @desc    Update page
// @access  Private
router.put('/:id', auth, [
  body('title').notEmpty().trim(),
  body('slug').notEmpty().trim(),
  body('content').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, slug, content, metaDescription, isPublished, order } = req.body;

    // Check if slug already exists (excluding current page)
    const existingPage = await Page.findOne({ 
      slug, 
      _id: { $ne: req.params.id } 
    });
    if (existingPage) {
      return res.status(400).json({ message: 'Page with this slug already exists' });
    }

    const updateData = {
      title,
      slug,
      content,
      metaDescription,
      isPublished: isPublished !== undefined ? isPublished : false,
      order: order || 0
    };

    const page = await Page.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }

    res.json(page);
  } catch (error) {
    console.error('Update page error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/pages/:id
// @desc    Delete page
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const page = await Page.findByIdAndDelete(req.params.id);
    if (!page) {
      return res.status(404).json({ message: 'Page not found' });
    }
    res.json({ message: 'Page deleted successfully' });
  } catch (error) {
    console.error('Delete page error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

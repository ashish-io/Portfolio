// ============================================
// Contact Route — POST /api/contact
// ============================================
// Validates and stores a contact form submission.

const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

/**
 * POST /api/contact
 * Stores a new contact message.
 * Body: { name, email, message }
 */
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // --- Validation ---
    const errors = [];

    if (!name || name.trim().length === 0) {
      errors.push('Name is required.');
    }

    if (!email || email.trim().length === 0) {
      errors.push('Email is required.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push('Please provide a valid email address.');
    }

    if (!message || message.trim().length === 0) {
      errors.push('Message is required.');
    }

    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    // --- Store in database ---
    const contact = await prisma.contact.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      },
    });

    res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received.',
      data: contact,
    });
  } catch (error) {
    console.error('Error saving contact:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to send message. Please try again later.',
    });
  }
});

module.exports = router;

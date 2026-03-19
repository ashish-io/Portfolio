// ============================================
// About Route — GET /api/about
// ============================================
// Returns the about section content from the database.

const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

/**
 * GET /api/about
 * Fetches the most recent about entry.
 */
router.get('/', async (req, res) => {
  try {
    // Get the first (and typically only) about entry
    const about = await prisma.about.findFirst({
      orderBy: { id: 'desc' },
    });

    if (!about) {
      return res.status(404).json({
        success: false,
        error: 'About content not found.',
      });
    }

    res.json({ success: true, data: about });
  } catch (error) {
    console.error('Error fetching about:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch about content. Please try again later.',
    });
  }
});

module.exports = router;

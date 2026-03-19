// ============================================
// Skills Route — GET /api/skills
// ============================================
// Returns all skills from the database.

const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

/**
 * GET /api/skills
 * Fetches all skills ordered by id.
 */
router.get('/', async (req, res) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: { id: 'asc' },
    });

    res.json({ success: true, data: skills });
  } catch (error) {
    console.error('Error fetching skills:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch skills. Please try again later.',
    });
  }
});

module.exports = router;

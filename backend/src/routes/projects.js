// ============================================
// Projects Route — GET /api/projects
// ============================================
// Returns all projects from the database.

const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

/**
 * GET /api/projects
 * Fetches all projects ordered by creation date (newest first).
 */
router.get('/', async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: projects });
  } catch (error) {
    console.error('Error fetching projects:', error.message);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch projects. Please try again later.',
    });
  }
});

module.exports = router;

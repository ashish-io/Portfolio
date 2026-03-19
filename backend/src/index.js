// ============================================
// Portfolio Backend — Express Server
// ============================================
// Main entry point for the backend API.
// Loads environment variables, sets up middleware,
// and mounts all API routes.

require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Import route handlers
const skillsRouter = require('./routes/skills');
const projectsRouter = require('./routes/projects');
const aboutRouter = require('./routes/about');
const contactRouter = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;

// ============================================
// Middleware
// ============================================

// Enable CORS for frontend dev server
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  methods: ['GET', 'POST'],
}));

// Parse JSON request bodies
app.use(express.json());

// ============================================
// API Routes
// ============================================

app.use('/api/skills', skillsRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/about', aboutRouter);
app.use('/api/contact', contactRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ============================================
// 404 Handler — catch unmatched routes
// ============================================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.method} ${req.originalUrl} not found.`,
  });
});

// ============================================
// Global Error Handler
// ============================================
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'An internal server error occurred.',
  });
});

// ============================================
// Start Server
// ============================================
app.listen(PORT, () => {
  console.log(`🚀 Portfolio API server running on http://localhost:${PORT}`);
});

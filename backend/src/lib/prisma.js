// ============================================
// Prisma Client Singleton
// ============================================
// Creates a single instance of PrismaClient to
// avoid creating multiple connections to the DB.

const { PrismaClient } = require('@prisma/client');

// Create a singleton instance
const prisma = new PrismaClient();

module.exports = prisma;

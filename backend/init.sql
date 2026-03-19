-- ============================================
-- Portfolio Database Initialization Script
-- ============================================
-- Run this file to create all tables and seed
-- sample data into your PostgreSQL database.
--
-- Usage:
--   psql -U your_user -d portfolio_db -f init.sql
-- ============================================

-- Drop existing tables (if any) to start fresh
DROP TABLE IF EXISTS contacts;
DROP TABLE IF EXISTS projects;
DROP TABLE IF EXISTS skills;
DROP TABLE IF EXISTS about;

-- ============================================
-- 1. Skills Table
-- ============================================
CREATE TABLE skills (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    level VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 2. Projects Table
-- ============================================
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    tech_stack TEXT NOT NULL,
    github_url VARCHAR(500),
    live_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 3. About Table
-- ============================================
CREATE TABLE about (
    id SERIAL PRIMARY KEY,
    content TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 4. Contacts Table
-- ============================================
CREATE TABLE contacts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- Seed Data: Skills
-- ============================================
INSERT INTO skills (name, level) VALUES
    ('React', 'Advanced'),
    ('Node.js', 'Advanced'),
    ('PostgreSQL', 'Intermediate'),
    ('Python', 'Intermediate'),
    ('JavaScript', 'Advanced'),
    ('TypeScript', 'Intermediate'),
    ('HTML & CSS', 'Advanced'),
    ('Git & GitHub', 'Advanced'),
    ('Docker', 'Beginner'),
    ('REST APIs', 'Advanced');

-- ============================================
-- Seed Data: Projects
-- ============================================
INSERT INTO projects (title, description, tech_stack, github_url, live_url) VALUES
    (
        'Portfolio Website',
        'A full-stack dynamic portfolio website built with React, Node.js, Express, and PostgreSQL. Features include dynamic content loading, contact form, and responsive design.',
        'React, Node.js, Express, PostgreSQL, Prisma',
        'https://github.com/username/portfolio',
        'https://portfolio.example.com'
    ),
    (
        'E-Commerce Platform',
        'A modern e-commerce platform with user authentication, product catalog, shopping cart, and secure payment integration using Stripe.',
        'Next.js, TypeScript, PostgreSQL, Stripe, Tailwind CSS',
        'https://github.com/username/ecommerce',
        'https://shop.example.com'
    ),
    (
        'Real-Time Chat App',
        'A real-time messaging application supporting private and group chats, file sharing, and online status indicators using WebSockets.',
        'React, Node.js, Socket.io, MongoDB, Redis',
        'https://github.com/username/chat-app',
        'https://chat.example.com'
    ),
    (
        'Task Management Dashboard',
        'A Kanban-style task management tool with drag-and-drop functionality, team collaboration features, and real-time updates.',
        'React, Express, PostgreSQL, DnD Kit, JWT Auth',
        'https://github.com/username/task-manager',
        'https://tasks.example.com'
    );

-- ============================================
-- Seed Data: About
-- ============================================
INSERT INTO about (content) VALUES
    ('Hi! I''m a passionate full-stack developer with a love for building clean, efficient, and scalable web applications. With experience in modern JavaScript frameworks, backend technologies, and database management, I enjoy turning complex problems into simple, beautiful solutions. When I''m not coding, you''ll find me exploring new technologies, contributing to open-source projects, or writing technical blog posts. I believe in writing code that is not only functional but also maintainable and well-documented.');

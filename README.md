# 🚀 Dynamic Portfolio Website

A full-stack dynamic portfolio website built with **React**, **Node.js**, **Express**, **PostgreSQL**, and **Prisma**.

All content is dynamically fetched from a PostgreSQL database through REST APIs — no hardcoded data in the frontend.

---

## 📁 Project Structure

```
├── backend/
│   ├── prisma/schema.prisma   # Prisma ORM schema
│   ├── src/
│   │   ├── index.js           # Express server
│   │   ├── lib/prisma.js      # Prisma client singleton
│   │   └── routes/            # API route handlers
│   ├── init.sql               # Database setup & seed data
│   ├── .env                   # Environment variables
│   └── package.json
├── frontend/
│   ├── public/                # Static files (sitemap, robots.txt)
│   ├── src/
│   │   ├── components/        # React components (Navbar, Hero, etc.)
│   │   ├── hooks/useFetch.js  # Custom data fetching hook
│   │   ├── App.jsx            # Root component
│   │   ├── index.css          # Design system
│   │   └── main.jsx           # Entry point
│   ├── index.html             # HTML with SEO meta tags
│   ├── .env                   # Frontend env variables
│   └── vite.config.js         # Vite config with API proxy
└── README.md
```

---

## 🛠️ Setup Instructions

### Prerequisites
- **Node.js** v18+ and npm
- **PostgreSQL** installed and running

### 1. Database Setup

```bash
# Create the database
psql -U postgres -c "CREATE DATABASE portfolio_db;"

# Run the init script to create tables and seed data
psql -U postgres -d portfolio_db -f backend/init.sql
```

> Edit `backend/.env` if your PostgreSQL credentials differ from the defaults (`postgres:postgres`).

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Start development server (port 5000)
npm run dev
```

The API will be available at `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server (port 5173)
npm run dev
```

Open `http://localhost:5173` in your browser.

> The Vite dev server proxies `/api/*` requests to the backend automatically.

---

## 📡 API Endpoints

| Method | Endpoint        | Description                      |
|--------|-----------------|----------------------------------|
| GET    | `/api/skills`   | Returns all skills               |
| GET    | `/api/projects` | Returns all projects             |
| GET    | `/api/about`    | Returns about section content    |
| POST   | `/api/contact`  | Stores a contact form submission |
| GET    | `/api/health`   | Health check                     |

---

## 🗃️ Database Schema

| Table      | Columns                                              |
|------------|------------------------------------------------------|
| `skills`   | id, name, level, created_at                          |
| `projects` | id, title, description, tech_stack, github_url, live_url, created_at |
| `about`    | id, content, updated_at                              |
| `contacts` | id, name, email, message, created_at                 |

---

## ✨ Features

- **Fully Dynamic** — All content fetched from PostgreSQL via REST APIs
- **Premium Dark UI** — Glassmorphism, gradients, and micro-animations
- **Responsive** — Optimized for mobile, tablet, and desktop
- **SEO Optimized** — Meta tags, Open Graph, sitemap.xml, robots.txt, semantic HTML
- **Error Handling** — Loading states, validation, and error messages
- **Contact Form** — Stores submissions in the database
- **Clean Architecture** — Modular components and API routes

---

## 🌐 Environment Variables

### Backend (`backend/.env`)
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/portfolio_db
PORT=5000
```

### Frontend (`frontend/.env`)
```
VITE_API_URL=http://localhost:5000
```

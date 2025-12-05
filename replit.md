# PakTech Interview - Glassdoor Interview Questions Aggregator

## Overview
A web application that aggregates and displays interview questions from major Pakistani software companies. Built with NestJS, React, Prisma ORM, and PostgreSQL.

## Purpose
Help software engineers and developers prepare for interviews at leading Pakistani tech companies by providing access to commonly asked interview questions organized by company, type, and difficulty.

## Current State
- Fully functional MVP with 10 Pakistani tech companies
- Interview questions categorized by type (Technical, Behavioral, HR)
- Difficulty levels (Easy, Medium, Hard)
- Search functionality across all questions
- Filtering by question type and difficulty
- Responsive design for mobile and desktop
- User authentication (register, login, logout) with JWT
- Save favorite questions and companies
- Compare questions across multiple companies side-by-side
- User-contributed questions and experiences feature

## Tech Stack Migration (December 2025)
Successfully migrated from Flask to NestJS + React:
- **Backend**: NestJS with modular architecture (auth, companies, questions, favorites, contributions modules)
- **ORM**: Prisma 7.x with PostgreSQL adapter
- **Frontend**: React 18 with TypeScript, Vite, React Router, React Query, Zustand
- **Styling**: Tailwind CSS with design guidelines
- **Authentication**: JWT-based auth with bcrypt password hashing

## Featured Companies
- Arbisoft
- NetSol Technologies
- Dubizzle Labs
- Systems Limited
- i2c Inc.
- Folio3
- TkXel
- NextBridge
- Techlogix
- Nayatel

## Project Structure
```
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── main.ts            # NestJS entry point
│   │   ├── app.module.ts      # Root module
│   │   ├── prisma/            # Prisma service and module
│   │   ├── auth/              # Authentication module (JWT, bcrypt)
│   │   ├── companies/         # Companies API module
│   │   ├── questions/         # Questions API module
│   │   ├── favorites/         # Favorites API module
│   │   ├── contributions/     # User contributions module
│   │   └── generated/prisma/  # Generated Prisma client
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Database seeding
│   └── prisma.config.ts       # Prisma configuration
├── frontend/                   # React Frontend
│   ├── src/
│   │   ├── main.tsx           # React entry point
│   │   ├── App.tsx            # Root component with routing
│   │   ├── components/        # Reusable components
│   │   │   ├── Layout.tsx
│   │   │   ├── QuestionCard.tsx
│   │   │   └── CompanyCard.tsx
│   │   ├── pages/             # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── CompanyDetail.tsx
│   │   │   ├── Search.tsx
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Favorites.tsx
│   │   │   ├── Compare.tsx
│   │   │   ├── Contribute.tsx
│   │   │   ├── MyContributions.tsx
│   │   │   └── About.tsx
│   │   └── lib/               # Utilities
│   │       ├── api.ts         # API client (Axios)
│   │       └── store.ts       # State management (Zustand)
│   ├── vite.config.ts
│   └── tailwind.config.js
├── start-nestjs-react.js       # Combined startup script
└── design_guidelines.md        # Frontend design guidelines

## Legacy Flask Files (deprecated)
├── app.py
├── main.py
├── models.py
├── routes.py
├── web_scraper.py
└── templates/
```

## Key Technologies
- **Backend**: NestJS, Prisma ORM 7.x, Passport.js, JWT
- **Database**: PostgreSQL
- **Frontend**: React 18, TypeScript, Vite, React Router, React Query, Zustand
- **Styling**: Tailwind CSS, Lucide React icons
- **Security**: bcrypt password hashing, JWT tokens

## Database Schema (Prisma)
- **User**: User accounts with authentication
- **Company**: Stores company information (name, slug, description, location, industry)
- **InterviewQuestion**: Stores questions (text, type, difficulty, role, date)
- **FavoriteQuestion**: User's saved questions
- **FavoriteCompany**: User's saved companies
- **UserContributedQuestion**: Community-contributed questions

## Running the Application

### NestJS + React Stack (New)
To run the new stack, use the Node.js startup script:
```bash
node start-nestjs-react.js
```

This starts:
- Backend: http://localhost:3001 (NestJS API)
- Frontend: http://localhost:5000 (React + Vite)

### API Endpoints
- `GET /api/companies` - List all companies
- `GET /api/companies/:slug` - Get company details
- `GET /api/companies/:slug/questions` - Get company questions with filters
- `GET /api/questions/search` - Search questions
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/favorites` - Get user's favorites
- `POST /api/contributions` - Submit a question

### Legacy Flask Stack
The application previously ran on Flask with Gunicorn:
```bash
gunicorn --bind 0.0.0.0:5000 --reuse-port --reload main:app
```

## Development Commands
```bash
# Generate Prisma client
cd backend && npx prisma generate

# Run database migrations
cd backend && npx prisma migrate dev

# Seed the database
cd backend && npx prisma db seed

# Start backend only
cd backend && npx ts-node src/main.ts

# Start frontend only
cd frontend && npx vite --host 0.0.0.0 --port 5000
```

## Recent Changes
- December 2025: Complete stack migration from Flask to NestJS + React
- Implemented Prisma 7.x ORM with PostgreSQL adapter
- Built React frontend with TypeScript, Tailwind CSS, React Query
- JWT-based authentication with Zustand state management
- All features migrated: auth, favorites, compare, contributions

## User Preferences
- Modern, clean UI design following Material Design principles
- Consistent color scheme with indigo/purple accents
- Mobile-responsive layouts
- Type-safe development with TypeScript

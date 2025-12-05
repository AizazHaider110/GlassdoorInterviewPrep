# PakTech Interview - Glassdoor Interview Questions Aggregator

## Overview
A web application that aggregates and displays interview questions from major Pakistani software companies. Built with Flask, PostgreSQL, and Tailwind CSS.

## Purpose
Help software engineers and developers prepare for interviews at leading Pakistani tech companies by providing access to commonly asked interview questions organized by company, type, and difficulty.

## Current State
- Fully functional MVP with 10 Pakistani tech companies
- Interview questions categorized by type (Technical, Behavioral, HR)
- Difficulty levels (Easy, Medium, Hard)
- Search functionality across all questions
- Filtering by question type and difficulty
- Responsive design for mobile and desktop
- User authentication (register, login, logout)
- Save favorite questions and companies
- Compare questions across multiple companies side-by-side
- User-contributed questions and experiences feature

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
├── app.py              # Flask application setup with SQLAlchemy and Flask-Login
├── main.py             # Application entry point
├── models.py           # Database models (User, Company, InterviewQuestion, Favorites, UserContributed)
├── routes.py           # Flask routes and view functions
├── web_scraper.py      # Web scraping utilities (trafilatura integration)
├── templates/          # Jinja2 HTML templates
│   ├── base.html       # Base template with navigation
│   ├── index.html      # Home page with company grid
│   ├── company_detail.html  # Company questions page with filters
│   ├── search_results.html  # Search results page
│   ├── about.html      # About page
│   ├── login.html      # User login page
│   ├── register.html   # User registration page
│   ├── favorites.html  # User's saved favorites
│   ├── compare.html    # Compare companies side-by-side
│   ├── contribute.html # Submit user questions
│   ├── my_contributions.html # User's submitted questions
│   └── error.html      # Error page template
└── design_guidelines.md # Frontend design guidelines
```

## Key Technologies
- **Backend**: Flask, Flask-SQLAlchemy, Flask-Login, Gunicorn
- **Database**: PostgreSQL
- **Frontend**: Jinja2 templates, Tailwind CSS, Feather Icons
- **Security**: Werkzeug password hashing

## Database Schema
- **User**: User accounts with authentication
- **Company**: Stores company information (name, slug, description, location, industry)
- **InterviewQuestion**: Stores questions (text, type, difficulty, role, date)
- **FavoriteQuestion**: User's saved questions
- **FavoriteCompany**: User's saved companies
- **UserContributedQuestion**: Community-contributed questions

## Running the Application
The application runs on port 5000 using Gunicorn:
```bash
gunicorn --bind 0.0.0.0:5000 --reuse-port --reload main:app
```

## Recent Changes
- December 2024: Added user authentication system
- Added favorites feature for questions and companies
- Added company comparison view
- Added user-contributed questions feature
- Improved navigation with user dropdown menu

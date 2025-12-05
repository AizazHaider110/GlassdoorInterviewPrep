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
├── app.py              # Flask application setup with SQLAlchemy
├── main.py             # Application entry point
├── models.py           # Database models (Company, InterviewQuestion)
├── routes.py           # Flask routes and view functions
├── web_scraper.py      # Web scraping utilities (trafilatura integration)
├── templates/          # Jinja2 HTML templates
│   ├── base.html       # Base template with navigation
│   ├── index.html      # Home page with company grid
│   ├── company_detail.html  # Company questions page with filters
│   ├── search_results.html  # Search results page
│   └── about.html      # About page
└── design_guidelines.md # Frontend design guidelines
```

## Key Technologies
- **Backend**: Flask, Flask-SQLAlchemy, Gunicorn
- **Database**: PostgreSQL
- **Frontend**: Jinja2 templates, Tailwind CSS, Feather Icons
- **Web Scraping**: Trafilatura (for future enhancements)

## Database Schema
- **Company**: Stores company information (name, slug, description, location, industry)
- **InterviewQuestion**: Stores questions (text, type, difficulty, role, date)

## Running the Application
The application runs on port 5000 using Gunicorn:
```bash
gunicorn --bind 0.0.0.0:5000 --reuse-port --reload main:app
```

## Recent Changes
- December 2024: Initial MVP release with 10 companies and curated interview questions
- Added search and filtering functionality
- Implemented responsive design following design guidelines

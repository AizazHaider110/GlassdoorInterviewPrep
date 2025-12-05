from flask import render_template, request, redirect, url_for, flash
from app import app, db
from models import Company, InterviewQuestion
from web_scraper import get_sample_questions_for_company
import logging

logger = logging.getLogger(__name__)


@app.errorhandler(404)
def page_not_found(e):
    """Handle 404 errors."""
    return render_template('error.html', 
                          error_code=404, 
                          error_message="Page Not Found",
                          error_description="The page you're looking for doesn't exist or has been moved."), 404


@app.errorhandler(500)
def internal_server_error(e):
    """Handle 500 errors."""
    return render_template('error.html',
                          error_code=500,
                          error_message="Internal Server Error",
                          error_description="Something went wrong on our end. Please try again later."), 500


PAKISTANI_COMPANIES = [
    {
        'name': 'Arbisoft',
        'slug': 'arbisoft',
        'description': 'Leading software development company specializing in EdTech and custom solutions. Known for Django/Python expertise.',
        'location': 'Lahore, Pakistan',
        'industry': 'Software Development',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/Arbisoft-Interview-Questions'
    },
    {
        'name': 'NetSol Technologies',
        'slug': 'netsol',
        'description': 'Global IT services company specializing in leasing and finance software solutions for the asset finance industry.',
        'location': 'Lahore, Pakistan',
        'industry': 'Financial Technology',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/NETSOL-Technologies-Interview-Questions'
    },
    {
        'name': 'Dubizzle Labs',
        'slug': 'dubizzle-labs',
        'description': 'Technology hub behind Dubizzle and OLX platforms. Focus on classifieds and marketplace solutions.',
        'location': 'Lahore, Pakistan',
        'industry': 'E-commerce / Marketplace',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/Dubizzle-Interview-Questions'
    },
    {
        'name': 'Systems Limited',
        'slug': 'systems-limited',
        'description': 'Pakistan\'s premier IT company offering consulting, enterprise solutions, and digital transformation services.',
        'location': 'Lahore, Pakistan',
        'industry': 'IT Consulting',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/Systems-Limited-Interview-Questions'
    },
    {
        'name': 'i2c Inc.',
        'slug': 'i2c',
        'description': 'Global fintech company providing banking, payments, and card processing solutions.',
        'location': 'Lahore, Pakistan',
        'industry': 'Financial Technology',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/i2c-Interview-Questions'
    },
    {
        'name': 'Folio3',
        'slug': 'folio3',
        'description': 'Software development company specializing in cloud-based, mobile, and enterprise solutions.',
        'location': 'Karachi, Pakistan',
        'industry': 'Software Development',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/Folio3-Interview-Questions'
    },
    {
        'name': 'TkXel',
        'slug': 'tkxel',
        'description': 'Technology company providing custom software development and IT consulting services.',
        'location': 'Lahore, Pakistan',
        'industry': 'IT Consulting',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/TkXel-Interview-Questions'
    },
    {
        'name': 'NextBridge',
        'slug': 'nextbridge',
        'description': 'IT services company offering software development, cloud solutions, and digital transformation.',
        'location': 'Lahore, Pakistan',
        'industry': 'IT Services',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/NextBridge-Interview-Questions'
    },
    {
        'name': 'Techlogix',
        'slug': 'techlogix',
        'description': 'IT consulting firm specializing in data analytics, business intelligence, and enterprise solutions.',
        'location': 'Lahore, Pakistan',
        'industry': 'IT Consulting',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/Techlogix-Interview-Questions'
    },
    {
        'name': 'Nayatel',
        'slug': 'nayatel',
        'description': 'Fiber optic internet and telecommunications company providing connectivity solutions.',
        'location': 'Islamabad, Pakistan',
        'industry': 'Telecommunications',
        'glassdoor_url': 'https://www.glassdoor.com/Interview/Nayatel-Interview-Questions'
    }
]


def seed_companies():
    """Seed database with Pakistani software companies if not already present."""
    try:
        for company_data in PAKISTANI_COMPANIES:
            existing = Company.query.filter_by(slug=company_data['slug']).first()
            if not existing:
                company = Company(
                    name=company_data['name'],
                    slug=company_data['slug'],
                    description=company_data['description'],
                    location=company_data['location'],
                    industry=company_data['industry'],
                    glassdoor_url=company_data['glassdoor_url']
                )
                db.session.add(company)
        db.session.commit()
        logger.info("Companies seeded successfully")
    except Exception as e:
        db.session.rollback()
        logger.error(f"Error seeding companies: {e}")


def seed_questions_for_company(company):
    """Seed sample questions for a company if not already present."""
    try:
        if company.questions.count() == 0:
            sample_questions = get_sample_questions_for_company(company.slug)
            for q_data in sample_questions:
                question = InterviewQuestion(
                    company_id=company.id,
                    question_text=q_data['question_text'],
                    question_type=q_data['question_type'],
                    difficulty=q_data['difficulty'],
                    role=q_data.get('role', 'Software Engineer'),
                    interview_date=q_data.get('interview_date', '2024')
                )
                db.session.add(question)
            db.session.commit()
            logger.info(f"Questions seeded for {company.name}")
    except Exception as e:
        db.session.rollback()
        logger.error(f"Error seeding questions for {company.name}: {e}")


@app.route('/')
def index():
    """Home page showing all companies."""
    seed_companies()
    companies = Company.query.all()
    
    for company in companies:
        if company.questions.count() == 0:
            seed_questions_for_company(company)
    
    companies_with_counts = []
    for company in companies:
        companies_with_counts.append({
            'id': company.id,
            'name': company.name,
            'slug': company.slug,
            'description': company.description,
            'location': company.location,
            'industry': company.industry,
            'question_count': company.questions.count()
        })
    
    return render_template('index.html', companies=companies_with_counts)


@app.route('/company/<slug>')
def company_detail(slug):
    """Show interview questions for a specific company."""
    company = Company.query.filter_by(slug=slug).first_or_404()
    
    if company.questions.count() == 0:
        seed_questions_for_company(company)
    
    question_type = request.args.get('type', 'all')
    difficulty = request.args.get('difficulty', 'all')
    search_query = request.args.get('q', '')
    
    questions_query = InterviewQuestion.query.filter_by(company_id=company.id)
    
    if question_type != 'all':
        questions_query = questions_query.filter_by(question_type=question_type)
    
    if difficulty != 'all':
        questions_query = questions_query.filter_by(difficulty=difficulty)
    
    if search_query:
        questions_query = questions_query.filter(
            InterviewQuestion.question_text.ilike(f'%{search_query}%')
        )
    
    questions = questions_query.all()
    
    type_counts = {
        'all': InterviewQuestion.query.filter_by(company_id=company.id).count(),
        'technical': InterviewQuestion.query.filter_by(company_id=company.id, question_type='technical').count(),
        'behavioral': InterviewQuestion.query.filter_by(company_id=company.id, question_type='behavioral').count(),
        'hr': InterviewQuestion.query.filter_by(company_id=company.id, question_type='hr').count(),
        'general': InterviewQuestion.query.filter_by(company_id=company.id, question_type='general').count()
    }
    
    return render_template(
        'company_detail.html',
        company=company,
        questions=questions,
        current_type=question_type,
        current_difficulty=difficulty,
        search_query=search_query,
        type_counts=type_counts
    )


@app.route('/search')
def search():
    """Search questions across all companies."""
    query = request.args.get('q', '')
    question_type = request.args.get('type', 'all')
    
    if not query:
        return redirect(url_for('index'))
    
    questions_query = InterviewQuestion.query.join(Company)
    
    questions_query = questions_query.filter(
        InterviewQuestion.question_text.ilike(f'%{query}%')
    )
    
    if question_type != 'all':
        questions_query = questions_query.filter(
            InterviewQuestion.question_type == question_type
        )
    
    questions = questions_query.all()
    
    return render_template(
        'search_results.html',
        query=query,
        questions=questions,
        current_type=question_type,
        result_count=len(questions)
    )


@app.route('/about')
def about():
    """About page."""
    return render_template('about.html')

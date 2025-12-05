from flask import render_template, request, redirect, url_for, flash
from flask_login import login_user, logout_user, login_required, current_user
from app import app, db
from models import Company, InterviewQuestion, User, FavoriteQuestion, FavoriteCompany, UserContributedQuestion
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
    
    favorite_company_ids = []
    if current_user.is_authenticated:
        favorite_company_ids = [fc.company_id for fc in current_user.favorite_companies.all()]
    
    companies_with_counts = []
    for company in companies:
        companies_with_counts.append({
            'id': company.id,
            'name': company.name,
            'slug': company.slug,
            'description': company.description,
            'location': company.location,
            'industry': company.industry,
            'question_count': company.questions.count(),
            'is_favorite': company.id in favorite_company_ids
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
    
    contributed_query = UserContributedQuestion.query.filter_by(company_id=company.id, is_approved=True)
    if question_type != 'all':
        contributed_query = contributed_query.filter_by(question_type=question_type)
    if difficulty != 'all':
        contributed_query = contributed_query.filter_by(difficulty=difficulty)
    if search_query:
        contributed_query = contributed_query.filter(
            UserContributedQuestion.question_text.ilike(f'%{search_query}%')
        )
    contributed_questions = contributed_query.all()
    
    favorite_question_ids = []
    is_company_favorite = False
    if current_user.is_authenticated:
        favorite_question_ids = [fq.question_id for fq in current_user.favorite_questions.all()]
        is_company_favorite = FavoriteCompany.query.filter_by(
            user_id=current_user.id, company_id=company.id
        ).first() is not None
    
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
        contributed_questions=contributed_questions,
        current_type=question_type,
        current_difficulty=difficulty,
        search_query=search_query,
        type_counts=type_counts,
        favorite_question_ids=favorite_question_ids,
        is_company_favorite=is_company_favorite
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
    
    favorite_question_ids = []
    if current_user.is_authenticated:
        favorite_question_ids = [fq.question_id for fq in current_user.favorite_questions.all()]
    
    return render_template(
        'search_results.html',
        query=query,
        questions=questions,
        current_type=question_type,
        result_count=len(questions),
        favorite_question_ids=favorite_question_ids
    )


@app.route('/about')
def about():
    """About page."""
    return render_template('about.html')


@app.route('/register', methods=['GET', 'POST'])
def register():
    """User registration."""
    if current_user.is_authenticated:
        return redirect(url_for('index'))
    
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        email = request.form.get('email', '').strip()
        password = request.form.get('password', '')
        confirm_password = request.form.get('confirm_password', '')
        
        if not username or not email or not password:
            flash('All fields are required.', 'error')
            return render_template('register.html')
        
        if password != confirm_password:
            flash('Passwords do not match.', 'error')
            return render_template('register.html')
        
        if len(password) < 6:
            flash('Password must be at least 6 characters.', 'error')
            return render_template('register.html')
        
        if User.query.filter_by(username=username).first():
            flash('Username already taken.', 'error')
            return render_template('register.html')
        
        if User.query.filter_by(email=email).first():
            flash('Email already registered.', 'error')
            return render_template('register.html')
        
        try:
            user = User(username=username, email=email)
            user.set_password(password)
            db.session.add(user)
            db.session.commit()
            login_user(user)
            flash('Registration successful! Welcome!', 'success')
            return redirect(url_for('index'))
        except Exception as e:
            db.session.rollback()
            logger.error(f"Registration error: {e}")
            flash('An error occurred. Please try again.', 'error')
    
    return render_template('register.html')


@app.route('/login', methods=['GET', 'POST'])
def login():
    """User login."""
    if current_user.is_authenticated:
        return redirect(url_for('index'))
    
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')
        
        user = User.query.filter_by(username=username).first()
        
        if user and user.check_password(password):
            login_user(user)
            flash('Login successful!', 'success')
            next_page = request.args.get('next')
            return redirect(next_page if next_page else url_for('index'))
        else:
            flash('Invalid username or password.', 'error')
    
    return render_template('login.html')


@app.route('/logout')
@login_required
def logout():
    """User logout."""
    logout_user()
    flash('You have been logged out.', 'info')
    return redirect(url_for('index'))


@app.route('/favorites')
@login_required
def favorites():
    """Show user's favorite questions and companies."""
    favorite_questions = FavoriteQuestion.query.filter_by(user_id=current_user.id).all()
    favorite_companies = FavoriteCompany.query.filter_by(user_id=current_user.id).all()
    
    questions = [fq.question for fq in favorite_questions if fq.question]
    companies = [fc.company for fc in favorite_companies if fc.company]
    
    return render_template('favorites.html', questions=questions, companies=companies)


@app.route('/toggle-favorite-question/<int:question_id>', methods=['POST'])
@login_required
def toggle_favorite_question(question_id):
    """Toggle favorite status for a question."""
    question = InterviewQuestion.query.get_or_404(question_id)
    
    existing = FavoriteQuestion.query.filter_by(
        user_id=current_user.id, question_id=question_id
    ).first()
    
    if existing:
        db.session.delete(existing)
        db.session.commit()
        flash('Question removed from favorites.', 'info')
    else:
        favorite = FavoriteQuestion(user_id=current_user.id, question_id=question_id)
        db.session.add(favorite)
        db.session.commit()
        flash('Question added to favorites!', 'success')
    
    return redirect(request.referrer or url_for('index'))


@app.route('/toggle-favorite-company/<int:company_id>', methods=['POST'])
@login_required
def toggle_favorite_company(company_id):
    """Toggle favorite status for a company."""
    company = Company.query.get_or_404(company_id)
    
    existing = FavoriteCompany.query.filter_by(
        user_id=current_user.id, company_id=company_id
    ).first()
    
    if existing:
        db.session.delete(existing)
        db.session.commit()
        flash(f'{company.name} removed from favorites.', 'info')
    else:
        favorite = FavoriteCompany(user_id=current_user.id, company_id=company_id)
        db.session.add(favorite)
        db.session.commit()
        flash(f'{company.name} added to favorites!', 'success')
    
    return redirect(request.referrer or url_for('index'))


@app.route('/compare')
def compare():
    """Compare questions across multiple companies."""
    company_slugs = request.args.getlist('companies')
    question_type = request.args.get('type', 'all')
    
    all_companies = Company.query.all()
    
    if not company_slugs:
        return render_template('compare.html', 
                             all_companies=all_companies, 
                             selected_companies=[], 
                             company_questions={},
                             current_type=question_type)
    
    selected_companies = Company.query.filter(Company.slug.in_(company_slugs)).all()
    
    company_questions = {}
    for company in selected_companies:
        query = InterviewQuestion.query.filter_by(company_id=company.id)
        if question_type != 'all':
            query = query.filter_by(question_type=question_type)
        company_questions[company.slug] = query.limit(10).all()
    
    return render_template('compare.html',
                         all_companies=all_companies,
                         selected_companies=selected_companies,
                         company_questions=company_questions,
                         current_type=question_type)


@app.route('/contribute', methods=['GET', 'POST'])
@login_required
def contribute():
    """Submit a user-contributed interview question."""
    companies = Company.query.all()
    
    if request.method == 'POST':
        company_id = request.form.get('company_id')
        question_text = request.form.get('question_text', '').strip()
        role = request.form.get('role', '').strip()
        question_type = request.form.get('question_type', 'general')
        difficulty = request.form.get('difficulty', 'medium')
        interview_date = request.form.get('interview_date', '')
        experience_notes = request.form.get('experience_notes', '').strip()
        
        if not company_id or not question_text:
            flash('Company and question are required.', 'error')
            return render_template('contribute.html', companies=companies)
        
        try:
            contribution = UserContributedQuestion(
                user_id=current_user.id,
                company_id=int(company_id),
                question_text=question_text,
                role=role or 'Software Engineer',
                question_type=question_type,
                difficulty=difficulty,
                interview_date=interview_date or '2024',
                experience_notes=experience_notes
            )
            db.session.add(contribution)
            db.session.commit()
            flash('Thank you for your contribution! Your question has been added.', 'success')
            return redirect(url_for('company_detail', slug=Company.query.get(company_id).slug))
        except Exception as e:
            db.session.rollback()
            logger.error(f"Contribution error: {e}")
            flash('An error occurred. Please try again.', 'error')
    
    return render_template('contribute.html', companies=companies)


@app.route('/my-contributions')
@login_required
def my_contributions():
    """Show user's contributed questions."""
    contributions = UserContributedQuestion.query.filter_by(user_id=current_user.id).order_by(
        UserContributedQuestion.created_at.desc()
    ).all()
    return render_template('my_contributions.html', contributions=contributions)

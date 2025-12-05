from datetime import datetime
from app import db
from flask_login import UserMixin
from werkzeug.security import generate_password_hash, check_password_hash


class User(UserMixin, db.Model):
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(64), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(256))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    favorite_questions = db.relationship('FavoriteQuestion', backref='user', lazy='dynamic', cascade='all, delete-orphan')
    favorite_companies = db.relationship('FavoriteCompany', backref='user', lazy='dynamic', cascade='all, delete-orphan')
    contributed_questions = db.relationship('UserContributedQuestion', backref='user', lazy='dynamic', cascade='all, delete-orphan')
    
    def set_password(self, password):
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        return check_password_hash(self.password_hash, password)
    
    def __repr__(self):
        return f'<User {self.username}>'


class Company(db.Model):
    __tablename__ = 'companies'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), unique=True, nullable=False)
    slug = db.Column(db.String(200), unique=True, nullable=False)
    glassdoor_url = db.Column(db.String(500))
    description = db.Column(db.Text)
    location = db.Column(db.String(200))
    industry = db.Column(db.String(200))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    questions = db.relationship('InterviewQuestion', backref='company', lazy='dynamic')
    favorited_by = db.relationship('FavoriteCompany', backref='company', lazy='dynamic', cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<Company {self.name}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'slug': self.slug,
            'description': self.description,
            'location': self.location,
            'industry': self.industry,
            'question_count': self.questions.count()
        }


class InterviewQuestion(db.Model):
    __tablename__ = 'interview_questions'
    
    id = db.Column(db.Integer, primary_key=True)
    company_id = db.Column(db.Integer, db.ForeignKey('companies.id'), nullable=False)
    question_text = db.Column(db.Text, nullable=False)
    role = db.Column(db.String(200))
    question_type = db.Column(db.String(50))
    difficulty = db.Column(db.String(20))
    interview_date = db.Column(db.String(100))
    source_url = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    favorited_by = db.relationship('FavoriteQuestion', backref='question', lazy='dynamic', cascade='all, delete-orphan')
    
    def __repr__(self):
        return f'<InterviewQuestion {self.id}>'
    
    def to_dict(self):
        return {
            'id': self.id,
            'company_id': self.company_id,
            'company_name': self.company.name if self.company else None,
            'question_text': self.question_text,
            'role': self.role,
            'question_type': self.question_type,
            'difficulty': self.difficulty,
            'interview_date': self.interview_date
        }


class FavoriteQuestion(db.Model):
    __tablename__ = 'favorite_questions'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    question_id = db.Column(db.Integer, db.ForeignKey('interview_questions.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    __table_args__ = (db.UniqueConstraint('user_id', 'question_id', name='unique_user_question'),)


class FavoriteCompany(db.Model):
    __tablename__ = 'favorite_companies'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    company_id = db.Column(db.Integer, db.ForeignKey('companies.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    __table_args__ = (db.UniqueConstraint('user_id', 'company_id', name='unique_user_company'),)


class UserContributedQuestion(db.Model):
    __tablename__ = 'user_contributed_questions'
    
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    company_id = db.Column(db.Integer, db.ForeignKey('companies.id'), nullable=False)
    question_text = db.Column(db.Text, nullable=False)
    role = db.Column(db.String(200))
    question_type = db.Column(db.String(50))
    difficulty = db.Column(db.String(20))
    interview_date = db.Column(db.String(100))
    experience_notes = db.Column(db.Text)
    is_approved = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    contributed_company = db.relationship('Company', backref='contributed_questions')
    
    def __repr__(self):
        return f'<UserContributedQuestion {self.id}>'

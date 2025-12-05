from datetime import datetime
from app import db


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
    question_type = db.Column(db.String(50))  # technical, behavioral, hr
    difficulty = db.Column(db.String(20))  # easy, medium, hard
    interview_date = db.Column(db.String(100))
    source_url = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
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

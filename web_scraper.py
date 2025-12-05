import trafilatura
import re
import logging
from typing import List, Dict, Optional

logger = logging.getLogger(__name__)


def get_website_text_content(url: str) -> Optional[str]:
    """
    Fetches and extracts text content from a URL using trafilatura.
    """
    try:
        downloaded = trafilatura.fetch_url(url)
        if downloaded:
            text = trafilatura.extract(downloaded)
            return text
        return None
    except Exception as e:
        logger.error(f"Error fetching URL {url}: {e}")
        return None


def classify_question_type(question: str) -> str:
    """
    Classifies a question as technical, behavioral, or hr based on keywords.
    """
    question_lower = question.lower()
    
    technical_keywords = [
        'algorithm', 'code', 'programming', 'database', 'sql', 'python',
        'javascript', 'java', 'api', 'system design', 'data structure',
        'complexity', 'debug', 'implement', 'function', 'class', 'oop',
        'recursion', 'array', 'string', 'tree', 'graph', 'sort', 'search',
        'react', 'node', 'angular', 'css', 'html', 'git', 'agile', 'scrum',
        'linux', 'docker', 'kubernetes', 'aws', 'cloud', 'testing', 'ci/cd',
        'rest', 'microservice', 'framework', 'library', 'optimize'
    ]
    
    behavioral_keywords = [
        'tell me about yourself', 'challenge', 'difficult situation',
        'team', 'conflict', 'leadership', 'mistake', 'failure', 'success',
        'time when', 'describe a situation', 'how do you handle', 'example',
        'experience', 'worked with', 'dealt with', 'overcome', 'manage',
        'prioritize', 'deadline', 'pressure', 'stress'
    ]
    
    hr_keywords = [
        'salary', 'expectation', 'why this company', 'why should we hire',
        'strengths', 'weaknesses', 'career goals', 'where do you see',
        'notice period', 'relocation', 'availability', 'benefits',
        'work culture', 'remote', 'hybrid', 'compensation'
    ]
    
    for keyword in technical_keywords:
        if keyword in question_lower:
            return 'technical'
    
    for keyword in behavioral_keywords:
        if keyword in question_lower:
            return 'behavioral'
    
    for keyword in hr_keywords:
        if keyword in question_lower:
            return 'hr'
    
    return 'general'


def estimate_difficulty(question: str) -> str:
    """
    Estimates question difficulty based on keywords and complexity.
    """
    question_lower = question.lower()
    
    hard_keywords = [
        'system design', 'architecture', 'optimize', 'scale', 'distributed',
        'complex algorithm', 'advanced', 'senior', 'lead', 'principal'
    ]
    
    easy_keywords = [
        'basic', 'simple', 'introduction', 'tell me about', 'describe',
        'what is', 'define', 'junior', 'intern', 'fresher', 'entry level'
    ]
    
    for keyword in hard_keywords:
        if keyword in question_lower:
            return 'hard'
    
    for keyword in easy_keywords:
        if keyword in question_lower:
            return 'easy'
    
    return 'medium'


def extract_questions_from_text(text: str, company_name: str) -> List[Dict]:
    """
    Extracts interview questions from scraped text content.
    """
    if not text:
        return []
    
    questions = []
    lines = text.split('\n')
    
    question_patterns = [
        r'^[\d]+[.)\s]+(.+\?)',
        r'^[-•]\s*(.+\?)',
        r'^Q[:\s]+(.+\?)',
        r'^\s*(.+\?)\s*$'
    ]
    
    for line in lines:
        line = line.strip()
        if not line or len(line) < 15:
            continue
            
        if '?' in line:
            for pattern in question_patterns:
                match = re.search(pattern, line, re.IGNORECASE)
                if match:
                    question_text = match.group(1).strip()
                    if len(question_text) > 10:
                        question_data = {
                            'question_text': question_text,
                            'question_type': classify_question_type(question_text),
                            'difficulty': estimate_difficulty(question_text),
                            'role': 'Software Engineer'
                        }
                        if question_data not in questions:
                            questions.append(question_data)
                    break
    
    return questions


def get_sample_questions_for_company(company_name: str) -> List[Dict]:
    """
    Returns curated sample interview questions for Pakistani software companies.
    These are commonly asked questions based on publicly available information.
    """
    common_technical = [
        {
            'question_text': 'What is the difference between a class and an object in OOP?',
            'question_type': 'technical',
            'difficulty': 'easy',
            'role': 'Software Engineer',
            'interview_date': '2024'
        },
        {
            'question_text': 'Explain the concept of RESTful APIs and their key principles.',
            'question_type': 'technical',
            'difficulty': 'medium',
            'role': 'Backend Developer',
            'interview_date': '2024'
        },
        {
            'question_text': 'How would you design a URL shortening service like bit.ly?',
            'question_type': 'technical',
            'difficulty': 'hard',
            'role': 'Senior Software Engineer',
            'interview_date': '2024'
        },
        {
            'question_text': 'What is the difference between SQL and NoSQL databases? When would you use each?',
            'question_type': 'technical',
            'difficulty': 'medium',
            'role': 'Software Engineer',
            'interview_date': '2024'
        },
        {
            'question_text': 'Explain the concept of version control and Git branching strategies.',
            'question_type': 'technical',
            'difficulty': 'easy',
            'role': 'Junior Developer',
            'interview_date': '2024'
        },
        {
            'question_text': 'How do you handle database migrations in production environments?',
            'question_type': 'technical',
            'difficulty': 'medium',
            'role': 'Backend Developer',
            'interview_date': '2024'
        },
        {
            'question_text': 'What are the SOLID principles in software development?',
            'question_type': 'technical',
            'difficulty': 'medium',
            'role': 'Software Engineer',
            'interview_date': '2024'
        },
        {
            'question_text': 'Explain the difference between microservices and monolithic architecture.',
            'question_type': 'technical',
            'difficulty': 'hard',
            'role': 'Senior Software Engineer',
            'interview_date': '2024'
        }
    ]
    
    common_behavioral = [
        {
            'question_text': 'Tell me about a challenging project you worked on and how you overcame obstacles.',
            'question_type': 'behavioral',
            'difficulty': 'medium',
            'role': 'Software Engineer',
            'interview_date': '2024'
        },
        {
            'question_text': 'Describe a situation where you had to work with a difficult team member.',
            'question_type': 'behavioral',
            'difficulty': 'medium',
            'role': 'Software Engineer',
            'interview_date': '2024'
        },
        {
            'question_text': 'How do you prioritize tasks when you have multiple deadlines?',
            'question_type': 'behavioral',
            'difficulty': 'easy',
            'role': 'Software Engineer',
            'interview_date': '2024'
        },
        {
            'question_text': 'Tell me about a time you had to learn a new technology quickly.',
            'question_type': 'behavioral',
            'difficulty': 'easy',
            'role': 'Junior Developer',
            'interview_date': '2024'
        }
    ]
    
    common_hr = [
        {
            'question_text': 'Why do you want to work at our company?',
            'question_type': 'hr',
            'difficulty': 'easy',
            'role': 'All Roles',
            'interview_date': '2024'
        },
        {
            'question_text': 'What are your salary expectations?',
            'question_type': 'hr',
            'difficulty': 'easy',
            'role': 'All Roles',
            'interview_date': '2024'
        },
        {
            'question_text': 'Where do you see yourself in 5 years?',
            'question_type': 'hr',
            'difficulty': 'easy',
            'role': 'All Roles',
            'interview_date': '2024'
        }
    ]
    
    company_specific = {
        'arbisoft': [
            {
                'question_text': 'Explain your experience with Django and Python web frameworks.',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Python Developer',
                'interview_date': '2024'
            },
            {
                'question_text': 'How would you implement a caching layer for a high-traffic web application?',
                'question_type': 'technical',
                'difficulty': 'hard',
                'role': 'Senior Developer',
                'interview_date': '2024'
            },
            {
                'question_text': 'Describe your experience working with EdTech platforms or similar projects.',
                'question_type': 'behavioral',
                'difficulty': 'medium',
                'role': 'Software Engineer',
                'interview_date': '2024'
            }
        ],
        'netsol': [
            {
                'question_text': 'Explain your understanding of the software development lifecycle (SDLC).',
                'question_type': 'technical',
                'difficulty': 'easy',
                'role': 'Software Engineer',
                'interview_date': '2024'
            },
            {
                'question_text': 'How would you design a financial transaction processing system?',
                'question_type': 'technical',
                'difficulty': 'hard',
                'role': 'Senior Developer',
                'interview_date': '2024'
            },
            {
                'question_text': 'Describe your experience with enterprise-level applications.',
                'question_type': 'behavioral',
                'difficulty': 'medium',
                'role': 'Software Engineer',
                'interview_date': '2024'
            }
        ],
        'systems-limited': [
            {
                'question_text': 'Explain your experience with Java and enterprise application development.',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Java Developer',
                'interview_date': '2024'
            },
            {
                'question_text': 'How do you ensure code quality in large-scale projects?',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Software Engineer',
                'interview_date': '2024'
            }
        ],
        'dubizzle-labs': [
            {
                'question_text': 'Describe your experience with React.js or modern frontend frameworks.',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Frontend Developer',
                'interview_date': '2024'
            },
            {
                'question_text': 'How would you optimize a marketplace application for performance?',
                'question_type': 'technical',
                'difficulty': 'hard',
                'role': 'Senior Developer',
                'interview_date': '2024'
            }
        ],
        'i2c': [
            {
                'question_text': 'Explain your understanding of payment processing systems and security.',
                'question_type': 'technical',
                'difficulty': 'hard',
                'role': 'Software Engineer',
                'interview_date': '2024'
            },
            {
                'question_text': 'What experience do you have with PCI-DSS compliance?',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Developer',
                'interview_date': '2024'
            }
        ],
        'folio3': [
            {
                'question_text': 'Describe your experience with mobile app development (iOS/Android).',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Mobile Developer',
                'interview_date': '2024'
            },
            {
                'question_text': 'How would you architect a cross-platform mobile application?',
                'question_type': 'technical',
                'difficulty': 'hard',
                'role': 'Senior Developer',
                'interview_date': '2024'
            }
        ],
        'tkxel': [
            {
                'question_text': 'Explain your experience with agile methodologies and sprint planning.',
                'question_type': 'behavioral',
                'difficulty': 'medium',
                'role': 'Software Engineer',
                'interview_date': '2024'
            },
            {
                'question_text': 'How do you handle client communication and requirement gathering?',
                'question_type': 'behavioral',
                'difficulty': 'medium',
                'role': 'Developer',
                'interview_date': '2024'
            }
        ],
        'nextbridge': [
            {
                'question_text': 'What experience do you have with cloud platforms (AWS/Azure/GCP)?',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Cloud Developer',
                'interview_date': '2024'
            },
            {
                'question_text': 'Explain the concept of containerization and your experience with Docker.',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'DevOps Engineer',
                'interview_date': '2024'
            }
        ],
        'techlogix': [
            {
                'question_text': 'Describe your experience with business intelligence and analytics tools.',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'BI Developer',
                'interview_date': '2024'
            },
            {
                'question_text': 'How would you design a data warehouse for a large enterprise?',
                'question_type': 'technical',
                'difficulty': 'hard',
                'role': 'Data Engineer',
                'interview_date': '2024'
            }
        ],
        'nayatel': [
            {
                'question_text': 'Explain your understanding of networking protocols and telecommunications.',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Network Engineer',
                'interview_date': '2024'
            },
            {
                'question_text': 'How would you troubleshoot network performance issues?',
                'question_type': 'technical',
                'difficulty': 'medium',
                'role': 'Network Engineer',
                'interview_date': '2024'
            }
        ]
    }
    
    slug = company_name.lower().replace(' ', '-').replace('_', '-')
    
    questions = common_technical.copy()
    questions.extend(common_behavioral)
    questions.extend(common_hr)
    
    if slug in company_specific:
        questions.extend(company_specific[slug])
    
    return questions

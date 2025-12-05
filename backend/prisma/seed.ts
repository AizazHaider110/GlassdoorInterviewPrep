import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const companies = [
  { name: 'Arbisoft', slug: 'arbisoft', description: 'Arbisoft is a leading software development company known for building products for top Silicon Valley startups.', location: 'Lahore, Pakistan', industry: 'Software Development' },
  { name: 'NetSol Technologies', slug: 'netsol', description: 'NetSol Technologies is a global IT services company specializing in asset finance and leasing industry solutions.', location: 'Lahore, Pakistan', industry: 'IT Services' },
  { name: 'Dubizzle Labs', slug: 'dubizzle-labs', description: 'Dubizzle Labs is the technology arm behind multiple classifieds platforms across the Middle East and North Africa.', location: 'Lahore, Pakistan', industry: 'E-commerce' },
  { name: 'Systems Limited', slug: 'systems-limited', description: 'Systems Limited is one of the largest IT services providers in Pakistan with global operations.', location: 'Lahore, Pakistan', industry: 'IT Consulting' },
  { name: 'i2c Inc.', slug: 'i2c', description: 'i2c Inc. provides payment and banking solutions for financial institutions worldwide.', location: 'Lahore, Pakistan', industry: 'FinTech' },
  { name: 'Folio3', slug: 'folio3', description: 'Folio3 is a software development company specializing in enterprise solutions and mobile applications.', location: 'Karachi, Pakistan', industry: 'Software Development' },
  { name: 'TkXel', slug: 'tkxel', description: 'TkXel provides software development and IT consulting services to clients worldwide.', location: 'Lahore, Pakistan', industry: 'IT Consulting' },
  { name: 'NextBridge', slug: 'nextbridge', description: 'NextBridge is a software development company focusing on web and mobile application development.', location: 'Lahore, Pakistan', industry: 'Software Development' },
  { name: 'Techlogix', slug: 'techlogix', description: 'Techlogix provides digital transformation services and enterprise solutions.', location: 'Lahore, Pakistan', industry: 'Digital Transformation' },
  { name: 'Nayatel', slug: 'nayatel', description: 'Nayatel is a telecommunications company providing fiber optic internet and related services.', location: 'Islamabad, Pakistan', industry: 'Telecommunications' },
];

const questionsData = [
  { company: 'arbisoft', questions: [
    { text: 'Explain the concept of closures in JavaScript and provide an example.', type: 'technical', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'How would you optimize a slow SQL query?', type: 'technical', difficulty: 'medium', role: 'Backend Developer' },
    { text: 'Describe your experience with Django REST Framework.', type: 'technical', difficulty: 'easy', role: 'Python Developer' },
    { text: 'Tell me about a time when you had to work with a difficult team member.', type: 'behavioral', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'What are your salary expectations?', type: 'hr', difficulty: 'easy', role: 'Software Engineer' },
    { text: 'Implement a function to check if a binary tree is balanced.', type: 'technical', difficulty: 'hard', role: 'Senior Software Engineer' },
    { text: 'Design a URL shortening service like bit.ly.', type: 'technical', difficulty: 'hard', role: 'System Design' },
    { text: 'How do you handle pressure and tight deadlines?', type: 'behavioral', difficulty: 'easy', role: 'Software Engineer' },
  ]},
  { company: 'netsol', questions: [
    { text: 'Explain the difference between abstract classes and interfaces in Java.', type: 'technical', difficulty: 'medium', role: 'Java Developer' },
    { text: 'What is your understanding of SOLID principles?', type: 'technical', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'Describe your experience with microservices architecture.', type: 'technical', difficulty: 'hard', role: 'Senior Developer' },
    { text: 'How do you prioritize tasks when you have multiple deadlines?', type: 'behavioral', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'Why do you want to work at NetSol?', type: 'hr', difficulty: 'easy', role: 'Software Engineer' },
    { text: 'Implement a LRU cache from scratch.', type: 'technical', difficulty: 'hard', role: 'Senior Software Engineer' },
  ]},
  { company: 'dubizzle-labs', questions: [
    { text: 'Explain React hooks and when you would use useEffect vs useMemo.', type: 'technical', difficulty: 'medium', role: 'Frontend Developer' },
    { text: 'How would you design a classifieds platform like OLX?', type: 'technical', difficulty: 'hard', role: 'System Design' },
    { text: 'What is your experience with TypeScript?', type: 'technical', difficulty: 'easy', role: 'Frontend Developer' },
    { text: 'Describe a situation where you improved code quality in a project.', type: 'behavioral', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'What are your career goals for the next 5 years?', type: 'hr', difficulty: 'easy', role: 'Software Engineer' },
  ]},
  { company: 'systems-limited', questions: [
    { text: 'Explain the differences between SQL and NoSQL databases.', type: 'technical', difficulty: 'medium', role: 'Backend Developer' },
    { text: 'How do you handle error handling in Node.js applications?', type: 'technical', difficulty: 'medium', role: 'Node.js Developer' },
    { text: 'What is your experience with cloud platforms like AWS or Azure?', type: 'technical', difficulty: 'medium', role: 'DevOps Engineer' },
    { text: 'Tell me about a time you had to learn a new technology quickly.', type: 'behavioral', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'Where do you see yourself in 3 years?', type: 'hr', difficulty: 'easy', role: 'Software Engineer' },
  ]},
  { company: 'i2c', questions: [
    { text: 'Explain the payment card transaction flow.', type: 'technical', difficulty: 'medium', role: 'FinTech Developer' },
    { text: 'What security considerations are important in payment systems?', type: 'technical', difficulty: 'hard', role: 'Security Engineer' },
    { text: 'How would you design a fraud detection system?', type: 'technical', difficulty: 'hard', role: 'System Design' },
    { text: 'Describe your experience with PCI DSS compliance.', type: 'technical', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'How do you stay updated with industry trends?', type: 'behavioral', difficulty: 'easy', role: 'Software Engineer' },
  ]},
  { company: 'folio3', questions: [
    { text: 'Explain the MVC architecture and its benefits.', type: 'technical', difficulty: 'easy', role: 'Software Engineer' },
    { text: 'How do you approach testing in your projects?', type: 'technical', difficulty: 'medium', role: 'QA Engineer' },
    { text: 'What is your experience with mobile development?', type: 'technical', difficulty: 'medium', role: 'Mobile Developer' },
    { text: 'Tell me about a challenging project you worked on.', type: 'behavioral', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'What motivates you in your work?', type: 'hr', difficulty: 'easy', role: 'Software Engineer' },
  ]},
  { company: 'tkxel', questions: [
    { text: 'Explain the concept of dependency injection.', type: 'technical', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'How do you ensure code quality in your team?', type: 'technical', difficulty: 'medium', role: 'Tech Lead' },
    { text: 'What is your experience with Agile methodologies?', type: 'behavioral', difficulty: 'easy', role: 'Software Engineer' },
    { text: 'Describe a time when you had to mentor a junior developer.', type: 'behavioral', difficulty: 'medium', role: 'Senior Developer' },
    { text: 'What are your expectations from this role?', type: 'hr', difficulty: 'easy', role: 'Software Engineer' },
  ]},
  { company: 'nextbridge', questions: [
    { text: 'Explain the virtual DOM in React and how it improves performance.', type: 'technical', difficulty: 'medium', role: 'React Developer' },
    { text: 'How do you handle state management in large React applications?', type: 'technical', difficulty: 'hard', role: 'Senior Frontend Developer' },
    { text: 'What is your experience with CI/CD pipelines?', type: 'technical', difficulty: 'medium', role: 'DevOps' },
    { text: 'Tell me about a time you disagreed with your manager.', type: 'behavioral', difficulty: 'hard', role: 'Software Engineer' },
    { text: 'Why are you leaving your current job?', type: 'hr', difficulty: 'medium', role: 'Software Engineer' },
  ]},
  { company: 'techlogix', questions: [
    { text: 'Explain the concept of containerization with Docker.', type: 'technical', difficulty: 'medium', role: 'DevOps Engineer' },
    { text: 'How would you approach a digital transformation project?', type: 'technical', difficulty: 'hard', role: 'Solution Architect' },
    { text: 'What is your experience with enterprise software?', type: 'technical', difficulty: 'medium', role: 'Software Engineer' },
    { text: 'Describe how you handle conflicts within a team.', type: 'behavioral', difficulty: 'medium', role: 'Team Lead' },
    { text: 'What do you know about Techlogix?', type: 'hr', difficulty: 'easy', role: 'Software Engineer' },
  ]},
  { company: 'nayatel', questions: [
    { text: 'Explain the OSI model and its layers.', type: 'technical', difficulty: 'medium', role: 'Network Engineer' },
    { text: 'What is your experience with network protocols?', type: 'technical', difficulty: 'medium', role: 'Network Engineer' },
    { text: 'How do you troubleshoot network connectivity issues?', type: 'technical', difficulty: 'medium', role: 'Support Engineer' },
    { text: 'Tell me about a time you resolved a critical issue under pressure.', type: 'behavioral', difficulty: 'hard', role: 'Engineer' },
    { text: 'What interests you about the telecommunications industry?', type: 'hr', difficulty: 'easy', role: 'Engineer' },
  ]},
];

async function main() {
  console.log('Seeding database...');
  
  for (const company of companies) {
    await prisma.company.upsert({
      where: { slug: company.slug },
      update: company,
      create: company,
    });
  }
  
  console.log('Companies seeded');
  
  for (const companyData of questionsData) {
    const company = await prisma.company.findUnique({ where: { slug: companyData.company } });
    if (!company) continue;
    
    for (const q of companyData.questions) {
      await prisma.interviewQuestion.create({
        data: {
          companyId: company.id,
          questionText: q.text,
          questionType: q.type,
          difficulty: q.difficulty,
          role: q.role,
          interviewDate: '2024',
        },
      });
    }
  }
  
  console.log('Questions seeded');
  console.log('Database seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });

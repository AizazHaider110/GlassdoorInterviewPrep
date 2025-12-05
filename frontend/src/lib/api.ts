import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface Company {
  id: number;
  name: string;
  slug: string;
  description: string;
  location: string;
  industry: string;
  questionCount?: number;
}

export interface Question {
  id: number;
  companyId: number;
  questionText: string;
  questionType: string;
  difficulty: string;
  role: string;
  interviewDate: string;
  company?: Company;
}

export interface User {
  id: number;
  username: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export const authApi = {
  register: (data: { username: string; email: string; password: string }) =>
    api.post<AuthResponse>('/auth/register', data),
  login: (data: { username: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data),
  me: () => api.get<User>('/auth/me'),
};

export const companiesApi = {
  getAll: () => api.get<Company[]>('/companies'),
  getBySlug: (slug: string) => api.get<Company>(`/companies/${slug}`),
  getQuestions: (slug: string, params?: { type?: string; difficulty?: string; q?: string }) =>
    api.get(`/companies/${slug}/questions`, { params }),
  getContributions: (slug: string) => api.get(`/companies/${slug}/contributions`),
};

export const questionsApi = {
  search: (params: { q: string; type?: string }) =>
    api.get<Question[]>('/questions/search', { params }),
};

export const favoritesApi = {
  getAll: () => api.get('/favorites'),
  getQuestionIds: () => api.get<number[]>('/favorites/question-ids'),
  getCompanyIds: () => api.get<number[]>('/favorites/company-ids'),
  toggleQuestion: (id: number) => api.post(`/favorites/questions/${id}/toggle`),
  toggleCompany: (id: number) => api.post(`/favorites/companies/${id}/toggle`),
};

export const contributionsApi = {
  create: (data: {
    companyId: number;
    questionText: string;
    role?: string;
    questionType?: string;
    difficulty?: string;
    interviewDate?: string;
    experienceNotes?: string;
  }) => api.post('/contributions', data),
  getMine: () => api.get('/contributions/mine'),
};

export default api;

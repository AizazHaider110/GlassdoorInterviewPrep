import { useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { companiesApi, favoritesApi } from '../lib/api';
import { useAuthStore } from '../lib/store';
import QuestionCard from '../components/QuestionCard';
import { Box, MapPin, Briefcase, Star, Plus, ChevronRight, Loader2, Search } from 'lucide-react';

export default function CompanyDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();

  const currentType = searchParams.get('type') || 'all';
  const currentDifficulty = searchParams.get('difficulty') || 'all';
  const searchQuery = searchParams.get('q') || '';

  const [localSearch, setLocalSearch] = useState(searchQuery);

  const { data: questionsData, isLoading } = useQuery({
    queryKey: ['company-questions', slug, currentType, currentDifficulty, searchQuery],
    queryFn: async () => {
      const response = await companiesApi.getQuestions(slug!, {
        type: currentType !== 'all' ? currentType : undefined,
        difficulty: currentDifficulty !== 'all' ? currentDifficulty : undefined,
        q: searchQuery || undefined,
      });
      return response.data;
    },
    enabled: !!slug,
  });

  const { data: contributionsData } = useQuery({
    queryKey: ['company-contributions', slug],
    queryFn: async () => {
      const response = await companiesApi.getContributions(slug!);
      return response.data;
    },
    enabled: !!slug,
  });

  const { data: favoriteQuestionIds } = useQuery({
    queryKey: ['favorite-question-ids'],
    queryFn: async () => {
      const response = await favoritesApi.getQuestionIds();
      return response.data;
    },
    enabled: isAuthenticated,
  });

  const { data: favoriteCompanyIds } = useQuery({
    queryKey: ['favorite-company-ids'],
    queryFn: async () => {
      const response = await favoritesApi.getCompanyIds();
      return response.data;
    },
    enabled: isAuthenticated,
  });

  const toggleQuestionFavorite = useMutation({
    mutationFn: (questionId: number) => favoritesApi.toggleQuestion(questionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorite-question-ids'] });
    },
  });

  const toggleCompanyFavorite = useMutation({
    mutationFn: (companyId: number) => favoritesApi.toggleCompany(companyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorite-company-ids'] });
    },
  });

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value === 'all' || value === '') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    setSearchParams(params);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleFilterChange('q', localSearch);
  };

  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
    setLocalSearch('');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  const company = questionsData?.company;
  const questions = questionsData?.questions || [];
  const typeCounts = questionsData?.typeCounts || { all: 0, technical: 0, behavioral: 0, hr: 0 };
  const contributions = contributionsData || [];

  const isCompanyFavorite = company && favoriteCompanyIds?.includes(company.id);

  return (
    <div>
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <span className="text-gray-900 font-medium">{company?.name}</span>
      </nav>

      {company && (
        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
                <Box className="w-8 h-8 text-indigo-600" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-gray-900">{company.name}</h1>
                  {isAuthenticated && (
                    <button
                      onClick={() => toggleCompanyFavorite.mutate(company.id)}
                      className={`p-1 transition-colors ${
                        isCompanyFavorite ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'
                      }`}
                    >
                      <Star className={`w-5 h-5 ${isCompanyFavorite ? 'fill-current' : ''}`} />
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {company.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    {company.industry}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-3xl font-bold text-indigo-600">{typeCounts.all}</div>
                <div className="text-sm text-gray-500">Interview Questions</div>
              </div>
              {isAuthenticated && (
                <Link
                  to={`/contribute?company=${company.id}`}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Question
                </Link>
              )}
            </div>
          </div>
          <p className="text-gray-600 mt-4">{company.description}</p>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl p-4 border border-gray-200 sticky top-24">
            <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>

            <form onSubmit={handleSearchSubmit} className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search questions..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </form>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Question Type</label>
              <div className="space-y-2">
                {[
                  { value: 'all', label: `All (${typeCounts.all})` },
                  { value: 'technical', label: `Technical (${typeCounts.technical})` },
                  { value: 'behavioral', label: `Behavioral (${typeCounts.behavioral})` },
                  { value: 'hr', label: `HR (${typeCounts.hr})` },
                ].map((option) => (
                  <label key={option.value} className="flex items-center">
                    <input
                      type="radio"
                      name="type"
                      value={option.value}
                      checked={currentType === option.value}
                      onChange={(e) => handleFilterChange('type', e.target.value)}
                      className="text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className="ml-2 text-sm text-gray-600">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
              <select
                value={currentDifficulty}
                onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="all">All Levels</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <button
              onClick={handleSearchSubmit}
              className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
            >
              Apply Filters
            </button>

            {(currentType !== 'all' || currentDifficulty !== 'all' || searchQuery) && (
              <button
                onClick={clearFilters}
                className="w-full mt-2 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Interview Questions</h2>
            <span className="text-sm text-gray-500">
              {questions.length + contributions.length} results
            </span>
          </div>

          {questions.length > 0 || contributions.length > 0 ? (
            <div className="space-y-4">
              {questions.map((question: any) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  isFavorite={favoriteQuestionIds?.includes(question.id)}
                  showFavoriteButton={isAuthenticated}
                  onToggleFavorite={(id) => toggleQuestionFavorite.mutate(id)}
                />
              ))}
              {contributions.map((contribution: any) => (
                <QuestionCard
                  key={`contrib-${contribution.id}`}
                  question={contribution}
                  isContributed={true}
                  experienceNotes={contribution.experienceNotes}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-12 border border-gray-200 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No questions found</h3>
              <p className="text-gray-500 mb-4">Try adjusting your filters or search terms.</p>
              <button
                onClick={clearFilters}
                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

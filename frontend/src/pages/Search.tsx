import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { questionsApi, favoritesApi } from '../lib/api';
import { useAuthStore } from '../lib/store';
import QuestionCard from '../components/QuestionCard';
import { Search as SearchIcon, Loader2 } from 'lucide-react';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();

  const query = searchParams.get('q') || '';
  const currentType = searchParams.get('type') || 'all';
  const [localQuery, setLocalQuery] = useState(query);

  const { data: questions, isLoading } = useQuery({
    queryKey: ['search', query, currentType],
    queryFn: async () => {
      if (!query) return [];
      const response = await questionsApi.search({
        q: query,
        type: currentType !== 'all' ? currentType : undefined,
      });
      return response.data;
    },
    enabled: !!query,
  });

  const { data: favoriteQuestionIds } = useQuery({
    queryKey: ['favorite-question-ids'],
    queryFn: async () => {
      const response = await favoritesApi.getQuestionIds();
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (localQuery) {
      params.set('q', localQuery);
    } else {
      params.delete('q');
    }
    setSearchParams(params);
  };

  const handleTypeChange = (type: string) => {
    const params = new URLSearchParams(searchParams);
    if (type === 'all') {
      params.delete('type');
    } else {
      params.set('type', type);
    }
    setSearchParams(params);
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Search Interview Questions</h1>
        <p className="text-gray-600">Search across all companies for specific interview questions</p>
      </div>

      <div className="max-w-2xl mx-auto mb-8">
        <form onSubmit={handleSearch}>
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search for interview questions..."
              className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl text-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </form>

        <div className="flex items-center justify-center gap-2 mt-4">
          {['all', 'technical', 'behavioral', 'hr'].map((type) => (
            <button
              key={type}
              onClick={() => handleTypeChange(type)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentType === type
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center min-h-[200px]">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
        </div>
      ) : query ? (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Results for "{query}"
            </h2>
            <span className="text-sm text-gray-500">{questions?.length || 0} results</span>
          </div>

          {questions && questions.length > 0 ? (
            <div className="space-y-4">
              {questions.map((question: any) => (
                <div key={question.id} className="relative">
                  <Link
                    to={`/company/${question.company.slug}`}
                    className="absolute top-4 right-4 text-sm text-indigo-600 hover:underline"
                  >
                    {question.company.name}
                  </Link>
                  <QuestionCard
                    question={question}
                    isFavorite={favoriteQuestionIds?.includes(question.id)}
                    showFavoriteButton={isAuthenticated}
                    onToggleFavorite={(id) => toggleQuestionFavorite.mutate(id)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-12 border border-gray-200 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-500">Try a different search term or filter.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center text-gray-500">
          Enter a search term to find interview questions.
        </div>
      )}
    </div>
  );
}

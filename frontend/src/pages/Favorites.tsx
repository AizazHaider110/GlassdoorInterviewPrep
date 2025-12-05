import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Navigate, Link } from 'react-router-dom';
import { favoritesApi } from '../lib/api';
import { useAuthStore } from '../lib/store';
import QuestionCard from '../components/QuestionCard';
import CompanyCard from '../components/CompanyCard';
import { Heart, Loader2 } from 'lucide-react';

export default function Favorites() {
  const { isAuthenticated } = useAuthStore();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      const response = await favoritesApi.getAll();
      return response.data;
    },
    enabled: isAuthenticated,
  });

  const toggleQuestionFavorite = useMutation({
    mutationFn: (questionId: number) => favoritesApi.toggleQuestion(questionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({ queryKey: ['favorite-question-ids'] });
    },
  });

  const toggleCompanyFavorite = useMutation({
    mutationFn: (companyId: number) => favoritesApi.toggleCompany(companyId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
      queryClient.invalidateQueries({ queryKey: ['favorite-company-ids'] });
    },
  });

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  const questions = data?.questions || [];
  const companies = data?.companies || [];

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-pink-100 rounded-xl flex items-center justify-center">
          <Heart className="w-6 h-6 text-red-500" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Favorites</h1>
          <p className="text-gray-600">Questions and companies you've saved</p>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Favorite Questions ({questions.length})
        </h2>
        {questions.length > 0 ? (
          <div className="space-y-4">
            {questions.map((question: any) => (
              <div key={question.id} className="relative">
                <Link
                  to={`/company/${question.company?.slug}`}
                  className="absolute top-4 right-12 text-sm text-indigo-600 hover:underline"
                >
                  {question.company?.name}
                </Link>
                <QuestionCard
                  question={question}
                  isFavorite={true}
                  showFavoriteButton={true}
                  onToggleFavorite={(id) => toggleQuestionFavorite.mutate(id)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No favorite questions yet.</p>
            <Link to="/" className="text-indigo-600 hover:underline mt-2 block">
              Browse companies to find questions
            </Link>
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Favorite Companies ({companies.length})
        </h2>
        {companies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company: any) => (
              <CompanyCard
                key={company.id}
                company={company}
                isFavorite={true}
                showFavoriteButton={true}
                onToggleFavorite={(id) => toggleCompanyFavorite.mutate(id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-8 border border-gray-200 text-center">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No favorite companies yet.</p>
            <Link to="/" className="text-indigo-600 hover:underline mt-2 block">
              Browse companies to add favorites
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

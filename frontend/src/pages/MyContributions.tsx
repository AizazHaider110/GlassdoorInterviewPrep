import { useQuery } from '@tanstack/react-query';
import { Navigate, Link } from 'react-router-dom';
import { contributionsApi } from '../lib/api';
import { useAuthStore } from '../lib/store';
import QuestionCard from '../components/QuestionCard';
import { FileText, Loader2, Plus } from 'lucide-react';

export default function MyContributions() {
  const { isAuthenticated } = useAuthStore();

  const { data: contributions, isLoading } = useQuery({
    queryKey: ['my-contributions'],
    queryFn: async () => {
      const response = await contributionsApi.getMine();
      return response.data;
    },
    enabled: isAuthenticated,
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

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-violet-100 rounded-xl flex items-center justify-center">
            <FileText className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Contributions</h1>
            <p className="text-gray-600">Questions you've shared with the community</p>
          </div>
        </div>
        <Link
          to="/contribute"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Question
        </Link>
      </div>

      {contributions && contributions.length > 0 ? (
        <div className="space-y-4">
          {contributions.map((contribution: any) => (
            <div key={contribution.id} className="relative">
              <Link
                to={`/company/${contribution.company.slug}`}
                className="absolute top-4 right-4 text-sm text-indigo-600 hover:underline"
              >
                {contribution.company.name}
              </Link>
              <QuestionCard
                question={contribution}
                isContributed={true}
                experienceNotes={contribution.experienceNotes}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 border border-gray-200 text-center">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No contributions yet</h3>
          <p className="text-gray-500 mb-4">
            Share your interview experience to help others prepare.
          </p>
          <Link
            to="/contribute"
            className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors gap-2"
          >
            <Plus className="w-4 h-4" />
            Contribute a Question
          </Link>
        </div>
      )}
    </div>
  );
}

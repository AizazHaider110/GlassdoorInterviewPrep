import { useQuery } from '@tanstack/react-query';
import { companiesApi, Company } from '../lib/api';
import CompanyCard from '../components/CompanyCard';
import { Loader2 } from 'lucide-react';

export default function Home() {
  const { data: companies, isLoading, error } = useQuery({
    queryKey: ['companies'],
    queryFn: async () => {
      const response = await companiesApi.getAll();
      return response.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Error loading companies. Please try again.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Pakistani Tech Interview Questions
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Prepare for interviews at top Pakistani software companies with real interview questions
          from candidates who have been through the process.
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Featured Companies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companies?.map((company: Company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      </div>
    </div>
  );
}

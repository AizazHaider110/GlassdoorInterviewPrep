import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { companiesApi, Company } from '../lib/api';
import { GitCompare, Loader2, X } from 'lucide-react';

export default function Compare() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedSlugs = searchParams.getAll('companies');
  const currentType = searchParams.get('type') || 'all';

  const { data: companies, isLoading: loadingCompanies } = useQuery({
    queryKey: ['companies'],
    queryFn: async () => {
      const response = await companiesApi.getAll();
      return response.data;
    },
  });

  const questionsQueries = selectedSlugs.map((slug) => ({
    queryKey: ['company-questions', slug, currentType],
    queryFn: async () => {
      const response = await companiesApi.getQuestions(slug, {
        type: currentType !== 'all' ? currentType : undefined,
      });
      return { slug, data: response.data };
    },
    enabled: !!slug,
  }));

  const { data: questionsData, isLoading: loadingQuestions } = useQuery({
    queryKey: ['compare-questions', selectedSlugs, currentType],
    queryFn: async () => {
      const results = await Promise.all(
        selectedSlugs.map(async (slug) => {
          const response = await companiesApi.getQuestions(slug, {
            type: currentType !== 'all' ? currentType : undefined,
          });
          return { slug, ...response.data };
        })
      );
      return results;
    },
    enabled: selectedSlugs.length > 0,
  });

  const toggleCompany = (slug: string) => {
    const params = new URLSearchParams();
    const current = selectedSlugs.includes(slug)
      ? selectedSlugs.filter((s) => s !== slug)
      : [...selectedSlugs, slug].slice(0, 4);
    current.forEach((s) => params.append('companies', s));
    if (currentType !== 'all') params.set('type', currentType);
    setSearchParams(params);
  };

  const handleTypeChange = (type: string) => {
    const params = new URLSearchParams();
    selectedSlugs.forEach((s) => params.append('companies', s));
    if (type !== 'all') params.set('type', type);
    setSearchParams(params);
  };

  if (loadingCompanies) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  const selectedCompanies = companies?.filter((c: Company) => selectedSlugs.includes(c.slug)) || [];

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center">
          <GitCompare className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compare Companies</h1>
          <p className="text-gray-600">Compare interview questions side-by-side</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">
          Select Companies to Compare (up to 4)
        </h3>
        <div className="flex flex-wrap gap-2">
          {companies?.map((company: Company) => (
            <button
              key={company.id}
              onClick={() => toggleCompany(company.slug)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedSlugs.includes(company.slug)
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {company.name}
              {selectedSlugs.includes(company.slug) && (
                <X className="w-4 h-4 inline ml-1" />
              )}
            </button>
          ))}
        </div>
      </div>

      {selectedSlugs.length > 0 && (
        <>
          <div className="flex items-center gap-2 mb-6">
            <span className="text-sm font-medium text-gray-700">Filter by type:</span>
            {['all', 'technical', 'behavioral', 'hr'].map((type) => (
              <button
                key={type}
                onClick={() => handleTypeChange(type)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                  currentType === type
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {loadingQuestions ? (
            <div className="flex items-center justify-center min-h-[200px]">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
          ) : (
            <div className={`grid gap-6 ${
              selectedSlugs.length === 1 ? 'grid-cols-1' :
              selectedSlugs.length === 2 ? 'grid-cols-1 lg:grid-cols-2' :
              selectedSlugs.length === 3 ? 'grid-cols-1 lg:grid-cols-3' :
              'grid-cols-1 lg:grid-cols-2 xl:grid-cols-4'
            }`}>
              {questionsData?.map((item: any) => (
                <div key={item.slug} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
                    <h3 className="font-semibold text-lg">{item.company.name}</h3>
                    <p className="text-sm opacity-90">{item.questions.length} questions</p>
                  </div>
                  <div className="p-4 max-h-96 overflow-y-auto space-y-3">
                    {item.questions.slice(0, 10).map((q: any) => (
                      <div key={q.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex gap-2 mb-2">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium tag-${q.questionType}`}>
                            {q.questionType}
                          </span>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium difficulty-${q.difficulty}`}>
                            {q.difficulty}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">{q.questionText}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {selectedSlugs.length === 0 && (
        <div className="bg-white rounded-xl p-12 border border-gray-200 text-center">
          <GitCompare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Select companies to compare</h3>
          <p className="text-gray-500">Choose up to 4 companies to see their interview questions side-by-side.</p>
        </div>
      )}
    </div>
  );
}

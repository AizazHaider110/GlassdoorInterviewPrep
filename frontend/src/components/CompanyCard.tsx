import { Link } from 'react-router-dom';
import { Box, MapPin, Briefcase, Star } from 'lucide-react';

interface Company {
  id: number;
  name: string;
  slug: string;
  description: string;
  location: string;
  industry: string;
  questionCount?: number;
}

interface CompanyCardProps {
  company: Company;
  isFavorite?: boolean;
  showFavoriteButton?: boolean;
  onToggleFavorite?: (id: number) => void;
}

export default function CompanyCard({
  company,
  isFavorite = false,
  showFavoriteButton = false,
  onToggleFavorite,
}: CompanyCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 card-hover relative">
      {showFavoriteButton && onToggleFavorite && (
        <button
          onClick={(e) => {
            e.preventDefault();
            onToggleFavorite(company.id);
          }}
          className={`absolute top-4 right-4 p-1 transition-colors ${
            isFavorite ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'
          }`}
        >
          <Star className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      )}

      <Link to={`/company/${company.slug}`}>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Box className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{company.name}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {company.location}
              </span>
            </div>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{company.description}</p>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-sm text-gray-500">
            <Briefcase className="w-4 h-4" />
            {company.industry}
          </span>
          {company.questionCount !== undefined && (
            <span className="text-sm font-medium text-indigo-600">
              {company.questionCount} questions
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}

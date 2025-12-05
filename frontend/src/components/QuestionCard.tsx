import { Heart, Code, Users, UserCheck, HelpCircle, User } from 'lucide-react';

interface Question {
  id: number;
  questionText: string;
  questionType: string;
  difficulty: string;
  role: string;
  interviewDate: string;
}

interface QuestionCardProps {
  question: Question;
  isFavorite?: boolean;
  showFavoriteButton?: boolean;
  onToggleFavorite?: (id: number) => void;
  isContributed?: boolean;
  experienceNotes?: string;
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'technical':
      return <Code className="w-3 h-3 mr-1" />;
    case 'behavioral':
      return <Users className="w-3 h-3 mr-1" />;
    case 'hr':
      return <UserCheck className="w-3 h-3 mr-1" />;
    default:
      return <HelpCircle className="w-3 h-3 mr-1" />;
  }
};

export default function QuestionCard({
  question,
  isFavorite = false,
  showFavoriteButton = false,
  onToggleFavorite,
  isContributed = false,
  experienceNotes,
}: QuestionCardProps) {
  return (
    <div
      className={`bg-white rounded-xl p-6 border border-gray-200 card-hover ${
        isContributed ? 'border-l-4 border-l-purple-500' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex flex-wrap gap-2">
          {isContributed && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
              <Users className="w-3 h-3 mr-1" />
              Community
            </span>
          )}
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tag-${question.questionType}`}>
            {getTypeIcon(question.questionType)}
            {question.questionType.charAt(0).toUpperCase() + question.questionType.slice(1)}
          </span>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium difficulty-${question.difficulty}`}>
            {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 whitespace-nowrap">{question.interviewDate}</span>
          {showFavoriteButton && onToggleFavorite && (
            <button
              onClick={() => onToggleFavorite(question.id)}
              className={`p-1 transition-colors ${
                isFavorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
      </div>

      <p className="text-gray-900 leading-relaxed mb-3">{question.questionText}</p>

      {experienceNotes && (
        <div className="bg-purple-50 rounded-lg p-3 mb-3 text-sm text-purple-800">
          <span className="font-medium">Experience notes: </span>
          {experienceNotes}
        </div>
      )}

      <div className="flex items-center gap-4 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <User className="w-4 h-4" />
          {question.role}
        </span>
      </div>
    </div>
  );
}

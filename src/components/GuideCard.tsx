import { Doc } from "../../convex/_generated/dataModel";

interface GuideCardProps {
  guide: Doc<"guides">;
  onClick: () => void;
}

export function GuideCard({ guide, onClick }: GuideCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'basic-training': return '🎯';
      case 'behavior': return '🧠';
      case 'health-care': return '🏥';
      case 'nutrition': return '🥘';
      case 'grooming': return '✂️';
      case 'exercise': return '🏃';
      case 'puppy-care': return '🐶';
      case 'senior-care': return '👴';
      default: return '📚';
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">{getCategoryIcon(guide.category)}</span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(guide.difficulty)}`}>
              {guide.difficulty}
            </span>
          </div>
          {guide.isPro && (
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              PRO
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {guide.title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {guide.description}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <span>👁️</span>
              <span>{guide.viewCount}</span>
            </div>
            {guide.ratingCount > 0 && (
              <div className="flex items-center space-x-1">
                <span>⭐</span>
                <span>{guide.averageRating.toFixed(1)}</span>
                <span>({guide.ratingCount})</span>
              </div>
            )}
          </div>
          <div className="text-xs">
            {guide.steps.length} steps
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              by {guide.authorName}
            </span>
            <span className="text-xs text-gray-500">
              {new Date(guide.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

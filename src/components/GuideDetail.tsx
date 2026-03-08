import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";
import { toast } from "sonner";
import { StarRating } from "./StarRating";
import { Comments } from "./Comments";

interface GuideDetailProps {
  guideId: Id<"guides">;
  onBack: () => void;
}

export function GuideDetail({ guideId, onBack }: GuideDetailProps) {
  const [hasViewed, setHasViewed] = useState(false);

  const guide = useQuery(api.guides.getGuide, { id: guideId });
  const userRating = useQuery(api.guides.getUserRating, { guideId });
  const userDogs = useQuery(api.dogs.getDogs);
  const completion = useQuery(api.guides.getCompletion, { guideId });
  const currentUser = useQuery(api.users.viewer);

  const viewGuide = useMutation(api.guides.viewGuide);
  const rateGuide = useMutation(api.guides.rateGuide);
  const completeGuide = useMutation(api.guides.completeGuide);

  const handleViewGuide = async () => {
    if (hasViewed || !currentUser) return;

    try {
      await viewGuide({ guideId });
      setHasViewed(true);
      toast.success("Đã mở khóa bài viết! Bạn bị trừ 15 Tokens.");
    } catch (error: any) {
      toast.error(error.message || "Lỗi khi mở khóa bài viết.");
    }
  };

  const handleRating = async (rating: number) => {
    try {
      await rateGuide({ guideId, rating });
      toast.success("Đánh giá thành công! Bạn nhận được 1 Token thưởng.");
    } catch (error: any) {
      toast.error(error.message || "Lỗi khi gửi đánh giá.");
    }
  };

  if (!guide || !currentUser) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const canViewContent = hasViewed || guide.authorId === currentUser._id;
  const needsPremium = guide.isPro && !currentUser.isPremium;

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
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-4"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to guides</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Guide Header */}
        <div className="p-8 border-b border-gray-200">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <span className="text-3xl">{getCategoryIcon(guide.category)}</span>
              <div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(guide.difficulty)}`}>
                  {guide.difficulty}
                </span>
                {guide.isPro && (
                  <span className="ml-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    PRO
                  </span>
                )}
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">{guide.title}</h1>
          <p className="text-lg text-gray-600 mb-6">{guide.description}</p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <span>👁️</span>
                <span>{guide.viewCount} views</span>
              </div>
              {guide.ratingCount > 0 && (
                <div className="flex items-center space-x-1">
                  <span>⭐</span>
                  <span>{guide.averageRating.toFixed(1)} ({guide.ratingCount} ratings)</span>
                </div>
              )}
              <div>
                <span>{guide.steps.length} steps</span>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              by {guide.authorName} • {new Date(guide.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Content Access */}
        {!canViewContent && (
          <div className="p-8 text-center bg-gray-50">
            {needsPremium ? (
              <div>
                <div className="text-6xl mb-4">🔒</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Premium Guide
                </h3>
                <p className="text-gray-600 mb-6">
                  This guide has been promoted to premium status due to its high rating (4.5+ stars with 300+ reviews).
                  Upgrade to premium to access this content.
                </p>
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600">
                  Upgrade to Premium
                </button>
              </div>
            ) : (
              <div>
                <div className="text-6xl mb-4">🪙</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Unlock this guide
                </h3>
                <p className="text-gray-600 mb-6">
                  Sử dụng 15 token để mở khóa bài viết này và hỗ trợ tác giả 5 tokens.
                </p>
                <button
                  onClick={handleViewGuide}
                  disabled={currentUser.tokens < 15}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {currentUser.tokens < 15 ? "Không đủ Token" : "Mở khóa với 15 Tokens"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Guide Content */}
        {canViewContent && (
          <div className="p-8">
            <div className="space-y-8">
              {guide.steps.map((step, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                  </div>

                  <div className="ml-11">
                    <p className="text-gray-700 mb-4 leading-relaxed">{step.content}</p>

                    {step.tips && step.tips.length > 0 && (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <h4 className="font-semibold text-yellow-800 mb-2">💡 Tips:</h4>
                        <ul className="space-y-1">
                          {step.tips.map((tip, tipIndex) => (
                            <li key={tipIndex} className="text-yellow-700 text-sm">
                              • {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Reward Section Filter */}
            {!completion ? (
              <div className="mt-12 p-8 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-xl text-white">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">🎓 Hoàn thành để nhận Chứng chỉ</h3>
                    <p className="text-blue-100 opacity-90">Hoàn thành bài học để nhận 5 XP cho bé chó trên Bảng xếp hạng và mở khóa hướng dẫn chuyên sâu.</p>
                  </div>
                  <div className="text-4xl">✨</div>
                </div>

                <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20">
                  <p className="text-sm font-medium mb-4 flex items-center">
                    <span className="mr-2">🪙 Chi phí hoàn thành: 15 Tokens</span>
                    <span className="mx-2">•</span>
                    <span className="ml-2 italic text-blue-200">(Tặng 5 Token miễn phí mỗi ngày)</span>
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {userDogs?.map((dog: any) => (
                      <button
                        key={dog._id}
                        onClick={async () => {
                          try {
                            await completeGuide({ guideId, dogId: dog._id });
                            toast.success(`Chúc mừng! ${dog.name} đã thăng cấp!`);
                          } catch (e: any) {
                            toast.error(e.message || "Lỗi khi hoàn thành.");
                          }
                        }}
                        className="flex items-center space-x-2 bg-white text-blue-700 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition transform hover:scale-105 active:scale-95 shadow-lg group"
                      >
                        <span>🐕</span>
                        <span>{dog.name}</span>
                        <span className="opacity-0 group-hover:opacity-100 ml-2 transition-opacity">→</span>
                      </button>
                    ))}
                    {(!userDogs || userDogs.length === 0) && (
                      <p className="text-blue-200 italic text-sm">Hãy tạo hồ sơ chó để bắt đầu tích lũy điểm!</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-12 space-y-8 animate-in fade-in zoom-in duration-500">
                <div className="p-8 bg-green-50 border-2 border-green-200 rounded-2xl flex items-center space-x-6">
                  <div className="text-6xl animate-bounce">🏆</div>
                  <div>
                    <h3 className="text-2xl font-bold text-green-900">Bài học đã hoàn thành!</h3>
                    <p className="text-green-700">Bạn đã mở khóa hướng dẫn chuyên sâu từ chuyên gia cho bài viết này.</p>
                  </div>
                </div>

                {/* Deep Guidance Section */}
                <div className="bg-white border border-blue-100 rounded-2xl shadow-lg overflow-hidden">
                  <div className="bg-blue-600 p-4 text-white font-bold flex items-center">
                    <span className="mr-2">🔍</span> 💡 Hướng dẫn chuyên sâu từ Chuyên gia
                  </div>
                  <div className="p-8 prose prose-blue max-w-none">
                    <h4 className="text-xl font-bold text-gray-800 mb-4">Các mẹo nâng cao để tối ưu hóa kết quả:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <h5 className="font-bold text-blue-700 mb-2">Tâm lý học hành vi</h5>
                        <p className="text-sm text-gray-600">Luôn giữ bình tĩnh. Chó có thể cảm nhận được nhịp tim và sự căng thẳng của bạn qua mùi mồ hôi. Hãy tập luyện khi bạn cảm thấy thư giãn nhất.</p>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                        <h5 className="font-bold text-blue-700 mb-2">Môi trường lý tưởng</h5>
                        <p className="text-sm text-gray-600">Giảm thiểu tiếng ồn và sự xao nhãng trong 15 phút đầu. Sử dụng ánh sáng ấm để tạo cảm giác an toàn cho bé.</p>
                      </div>
                    </div>
                    <div className="mt-8 p-4 bg-yellow-50 rounded-xl border border-yellow-100 text-sm text-yellow-800 italic">
                      <strong>Lưu ý:</strong> Mỗi giống chó có cá tính riêng. Nếu bài tập này không hiệu quả ngay, hãy kiên trì lặp lại vào sáng sớm ngày mai.
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Rating Section */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Rate this guide</h3>
              <div className="flex items-center space-x-4">
                <StarRating
                  rating={userRating || 0}
                  onRating={handleRating}
                  readonly={!!userRating}
                />
                <span className="text-sm text-gray-600">
                  {userRating ? "You rated this guide" : "Click to rate"}
                </span>
              </div>
            </div>

            {/* Comments Section */}
            <Comments guideId={guideId} />
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { GuideCard } from "./GuideCard";
import { SearchBar } from "./SearchBar";
import { CategoryFilter } from "./CategoryFilter";
import { Id } from "../../convex/_generated/dataModel";

interface HomePageProps {
  onViewGuide: (guideId: Id<"guides">) => void;
}

export function HomePage({ onViewGuide }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");

  const guides = useQuery(api.guides.getGuides, {
    search: searchQuery || undefined,
    category: selectedCategory || undefined,
    difficulty: selectedDifficulty || undefined,
    limit: 20,
  });

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center bg-slate-900/50 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold text-white mb-4">
          Học cách Huấn luyện & Chăm sóc Cún cưng
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
          Khám phá các hướng dẫn từng bước, lời khuyên từ chuyên gia và các kỹ thuật đã được chứng minh để xây dựng mối liên kết bền chặt với người bạn lông xù của bạn.
        </p>

        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Search for training guides, care tips, behavior solutions..."
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <CategoryFilter
          value={selectedCategory}
          onChange={setSelectedCategory}
        />

        <select
          value={selectedDifficulty}
          onChange={(e) => setSelectedDifficulty(e.target.value)}
          className="px-4 py-2 bg-slate-900 border border-slate-700 text-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Tất cả độ khó</option>
          <option value="beginner">Cơ bản</option>
          <option value="intermediate">Trung cấp</option>
          <option value="advanced">Nâng cao</option>
        </select>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {guides?.map((guide) => (
          <GuideCard
            key={guide._id}
            guide={guide}
            onClick={() => onViewGuide(guide._id)}
          />
        ))}
      </div>

      {guides?.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-white mb-2">
            Không tìm thấy bài viết nào
          </h3>
          <p className="text-gray-400">
            Hãy thử điều chỉnh tìm kiếm hoặc bộ lọc để tìm thấy nội dung bạn cần.
          </p>
        </div>
      )}
    </div>
  );
}

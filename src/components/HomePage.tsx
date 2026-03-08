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

  const guides = useQuery(api.guides.getGuides, {
    search: searchQuery || undefined,
    category: selectedCategory || undefined,
    limit: 20,
  });

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Học cách Huấn luyện & Chăm sóc Cún cưng
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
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
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Không tìm thấy bài viết nào
          </h3>
          <p className="text-gray-600">
            Hãy thử điều chỉnh tìm kiếm hoặc bộ lọc để tìm thấy nội dung bạn cần.
          </p>
        </div>
      )}
    </div>
  );
}

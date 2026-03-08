import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  userProfiles: defineTable({
    userId: v.id("users"), // Reference to auth users table
    tokens: v.number(),
    isPremium: v.boolean(),
    lastDailyRewardAt: v.optional(v.number()),
    joinedAt: v.number(),
  }).index("by_user", ["userId"]),

  guides: defineTable({
    title: v.string(),
    description: v.string(),
    category: v.string(),
    difficulty: v.string(), // "beginner", "intermediate", "advanced"
    authorId: v.id("users"), // Reference to auth users table
    authorName: v.string(),
    steps: v.array(v.object({
      title: v.string(),
      content: v.string(),
      imageId: v.optional(v.id("_storage")),
      tips: v.optional(v.array(v.string())),
    })),
    tags: v.array(v.string()),
    viewCount: v.number(),
    averageRating: v.number(),
    ratingCount: v.number(),
    totalRatingPoints: v.number(),
    isPro: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_author", ["authorId"])
    .index("by_category", ["category"])
    .index("by_rating", ["averageRating"])
    .index("by_views", ["viewCount"])
    .index("by_created", ["createdAt"])
    .searchIndex("search_guides", {
      searchField: "title",
      filterFields: ["category", "difficulty", "isPro"],
    }),

  ratings: defineTable({
    guideId: v.id("guides"),
    userId: v.id("users"),
    rating: v.number(), // 1-5 stars
    createdAt: v.number(),
  })
    .index("by_guide", ["guideId"])
    .index("by_user", ["userId"])
    .index("by_guide_user", ["guideId", "userId"]),

  comments: defineTable({
    guideId: v.id("guides"),
    userId: v.id("users"),
    userName: v.string(),
    content: v.string(),
    parentId: v.optional(v.id("comments")),
    createdAt: v.number(),
  })
    .index("by_guide", ["guideId"])
    .index("by_user", ["userId"])
    .index("by_parent", ["parentId"]),

  views: defineTable({
    guideId: v.id("guides"),
    userId: v.id("users"),
    viewedAt: v.number(),
  })
    .index("by_guide", ["guideId"])
    .index("by_user", ["userId"])
    .index("by_guide_user", ["guideId", "userId"]),

  tokenTransactions: defineTable({
    userId: v.id("users"), // Reference to auth users table
    amount: v.number(),
    type: v.string(), // "initial", "post_guide", "view_received", "rating_given"
    description: v.string(),
    relatedGuideId: v.optional(v.id("guides")),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_type", ["type"]),

  dogs: defineTable({
    name: v.string(),
    breed: v.string(),
    age: v.number(),
    weight: v.optional(v.number()),
    ownerId: v.id("users"),
    points: v.number(), // For leaderboard
    photoId: v.optional(v.id("_storage")),
    bio: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_owner", ["ownerId"])
    .index("by_points", ["points"]),

  careTasks: defineTable({
    dogId: v.id("dogs"),
    userId: v.id("users"),
    title: v.string(),
    type: v.string(), // "feeding", "walking", "grooming", "training", "medical"
    description: v.optional(v.string()),
    frequency: v.string(), // "daily", "weekly", "monthly", "once"
    isCompleted: v.boolean(),
    lastCompletedAt: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_dog", ["dogId"])
    .index("by_user", ["userId"]),

  completions: defineTable({
    guideId: v.id("guides"),
    userId: v.id("users"),
    dogId: v.id("dogs"),
    completedAt: v.number(),
  })
    .index("by_guide_user", ["guideId", "userId"])
    .index("by_dog", ["dogId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});

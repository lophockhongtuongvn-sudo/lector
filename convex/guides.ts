import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { api } from "./_generated/api";

export const createGuide = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    category: v.string(),
    difficulty: v.string(),
    steps: v.array(v.object({
      title: v.string(),
      content: v.string(),
      imageId: v.optional(v.id("_storage")),
      tips: v.optional(v.array(v.string())),
    })),
    tags: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Must be logged in");

    const authUser = await ctx.db.get(userId);
    if (!authUser) throw new Error("User not found");

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile) throw new Error("User profile not found");

    const user = { ...authUser, ...userProfile };

    const guideId = await ctx.db.insert("guides", {
      title: args.title,
      description: args.description,
      category: args.category,
      difficulty: args.difficulty,
      authorId: authUser._id,
      authorName: authUser.name || authUser.email || "Anonymous",
      steps: args.steps,
      tags: args.tags,
      viewCount: 0,
      averageRating: 0,
      ratingCount: 0,
      totalRatingPoints: 0,
      isPro: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    // Award tokens for posting
    await ctx.runMutation(api.users.updateTokens, {
      userId: authUser._id,
      amount: 10,
      type: "post_guide",
      description: "Posted a new guide",
      relatedGuideId: guideId,
    });

    return guideId;
  },
});

export const getGuides = query({
  args: {
    category: v.optional(v.string()),
    difficulty: v.optional(v.string()),
    search: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit || 20;

    if (args.search) {
      return await ctx.db
        .query("guides")
        .withSearchIndex("search_guides", (q) => {
          let query = q.search("title", args.search!);
          if (args.category) query = query.eq("category", args.category);
          if (args.difficulty) query = query.eq("difficulty", args.difficulty);
          return query;
        })
        .take(limit);
    }

    if (args.category) {
      return await ctx.db
        .query("guides")
        .withIndex("by_category", (q) => q.eq("category", args.category!))
        .order("desc")
        .take(limit);
    }

    return await ctx.db
      .query("guides")
      .order("desc")
      .take(limit);
  },
});

export const getGuide = query({
  args: { id: v.id("guides") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const viewGuide = mutation({
  args: { guideId: v.id("guides") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return;

    const authUser = await ctx.db.get(userId);
    if (!authUser) return;

    let userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile) {
      const profileId = await ctx.db.insert("userProfiles", {
        userId: userId,
        tokens: 1000,
        isPremium: false,
        lastDailyRewardAt: Date.now(),
        joinedAt: Date.now(),
      });
      userProfile = (await ctx.db.get(profileId))!;
    }

    const user = { ...authUser, ...userProfile };

    const guide = await ctx.db.get(args.guideId);
    if (!guide) return;

    // Check if user already viewed this guide
    const existingView = await ctx.db
      .query("views")
      .withIndex("by_guide_user", (q) =>
        q.eq("guideId", args.guideId).eq("userId", authUser._id)
      )
      .first();

    if (existingView) return; // Already viewed

    // Check if user has enough tokens (15 tokens to view)
    if (userProfile.tokens < 15) {
      throw new Error("Không đủ Token để mở khóa bài viết (Cần 15)");
    }

    // Check if guide is pro and user is not premium
    if (guide.isPro && !userProfile.isPremium) {
      throw new Error("Đây là bài viết Premium. Vui lòng nâng cấp để xem.");
    }

    // Deduct token from viewer
    await ctx.runMutation(api.users.updateTokens, {
      userId: authUser._id,
      amount: -15,
      type: "view_guide",
      description: `Mở khóa bài viết: ${guide.title}`,
      relatedGuideId: args.guideId,
    });

    // Award tokens to author (if not viewing own guide)
    if (guide.authorId !== authUser._id) {
      await ctx.runMutation(api.users.updateTokens, {
        userId: guide.authorId,
        amount: 5,
        type: "view_received",
        description: `Có người đã xem bài viết của bạn: ${guide.title}`,
        relatedGuideId: args.guideId,
      });
    }

    // Record the view
    await ctx.db.insert("views", {
      guideId: args.guideId,
      userId: authUser._id,
      viewedAt: Date.now(),
    });

    // Update view count
    await ctx.db.patch(args.guideId, {
      viewCount: guide.viewCount + 1,
    });
  },
});

export const rateGuide = mutation({
  args: {
    guideId: v.id("guides"),
    rating: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Must be logged in");

    const authUser = await ctx.db.get(userId);
    if (!authUser) throw new Error("User not found");

    let userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile) {
      const profileId = await ctx.db.insert("userProfiles", {
        userId: userId,
        tokens: 1000,
        isPremium: false,
        lastDailyRewardAt: Date.now(),
        joinedAt: Date.now(),
      });
      userProfile = (await ctx.db.get(profileId))!;
    }

    const user = { ...authUser, ...userProfile };

    if (args.rating < 1 || args.rating > 5) {
      throw new Error("Rating must be between 1 and 5");
    }

    const guide = await ctx.db.get(args.guideId);
    if (!guide) throw new Error("Guide not found");

    // Check if user already rated this guide
    const existingRating = await ctx.db
      .query("ratings")
      .withIndex("by_guide_user", (q) =>
        q.eq("guideId", args.guideId).eq("userId", authUser._id)
      )
      .first();

    if (existingRating) {
      throw new Error("Bạn đã đánh giá bài viết này rồi. Không thể đánh giá lại!");
    }

    // Create new rating
    await ctx.db.insert("ratings", {
      guideId: args.guideId,
      userId: authUser._id,
      rating: args.rating,
      createdAt: Date.now(),
    });

    // Award token for rating
    await ctx.runMutation(api.users.updateTokens, {
      userId: authUser._id,
      amount: 1,
      type: "rating_given",
      description: `Rated guide: ${guide.title}`,
      relatedGuideId: args.guideId,
    });

    // Update guide stats
    const newRatingCount = guide.ratingCount + 1;
    const newTotal = guide.totalRatingPoints + args.rating;
    const newAverage = newTotal / newRatingCount;

    await ctx.db.patch(args.guideId, {
      ratingCount: newRatingCount,
      totalRatingPoints: newTotal,
      averageRating: newAverage,
    });

    // Check if guide should become pro (300+ ratings and 4.5+ stars)
    if (newRatingCount >= 300 && newAverage >= 4.5) {
      await ctx.db.patch(args.guideId, {
        isPro: true,
      });
    }
  },
});

export const getUserRating = query({
  args: { guideId: v.id("guides") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const authUser = await ctx.db.get(userId);
    if (!authUser) return null;

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile) return null;

    const user = { ...authUser, ...userProfile };

    const rating = await ctx.db
      .query("ratings")
      .withIndex("by_guide_user", (q) =>
        q.eq("guideId", args.guideId).eq("userId", authUser._id)
      )
      .first();

    return rating?.rating || null;
  },
});

export const completeGuide = mutation({
  args: {
    guideId: v.id("guides"),
    dogId: v.id("dogs"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Must be logged in");

    const authUser = await ctx.db.get(userId);
    if (!authUser) throw new Error("User not found");

    let userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile) {
      const profileId = await ctx.db.insert("userProfiles", {
        userId: userId,
        tokens: 1000,
        isPremium: false,
        lastDailyRewardAt: Date.now(),
        joinedAt: Date.now(),
      });
      userProfile = (await ctx.db.get(profileId))!;
    }

    const user = { ...authUser, ...userProfile };

    // 1. Check if already completed for this dog and guide
    const existing = await ctx.db
      .query("completions")
      .withIndex("by_guide_user", (q) => q.eq("guideId", args.guideId).eq("userId", authUser._id))
      .filter(q => q.eq(q.field("dogId"), args.dogId))
      .first();

    if (existing) throw new Error("Dog already completed this lesson!");

    // 2. Deduct tokens (15 tokens for completion/advanced info)
    if (userProfile.tokens < 15) throw new Error("Không đủ Token để hoàn thành bài học (Cần 15)");

    await ctx.runMutation(api.users.updateTokens, {
      userId: authUser._id,
      amount: -15,
      type: "complete_guide",
      description: `Hoàn thành bài học: ${args.guideId}`,
    });

    // 3. Award points to dog (5 XP)
    const dog = await ctx.db.get(args.dogId);
    if (!dog) throw new Error("Chó không tồn tại");
    await ctx.db.patch(args.dogId, { points: dog.points + 5 });

    // 4. Record completion
    await ctx.db.insert("completions", {
      guideId: args.guideId,
      userId: authUser._id,
      dogId: args.dogId,
      completedAt: Date.now(),
    });

    return { success: true };
  },
});

export const getCompletion = query({
  args: { guideId: v.id("guides") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    return await ctx.db
      .query("completions")
      .withIndex("by_guide_user", (q) => q.eq("guideId", args.guideId).eq("userId", userId))
      .first();
  },
});

export const generateUploadUrl = mutation({
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

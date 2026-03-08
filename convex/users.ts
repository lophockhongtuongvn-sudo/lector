import { v } from "convex/values";
import { query, mutation, QueryCtx, MutationCtx } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getCurrentUser = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const authUser = await ctx.db.get(userId);
    if (!authUser) return null;

    let userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    if (!userProfile) {
      // Create user profile with initial tokens
      const profileId = await ctx.db.insert("userProfiles", {
        userId: userId,
        tokens: 1000,
        isPremium: false,
        lastDailyRewardAt: Date.now(),
        joinedAt: Date.now(),
      });

      // Record initial token transaction
      await ctx.db.insert("tokenTransactions", {
        userId: userId,
        amount: 1000,
        type: "initial",
        description: "Welcome bonus tokens",
        createdAt: Date.now(),
      });

      userProfile = await ctx.db.get(profileId);
    } else {
      // Check for daily reward
      const now = Date.now();
      const lastReward = userProfile.lastDailyRewardAt || 0;
      const oneDayInMs = 24 * 60 * 60 * 1000;

      const startOfToday = new Date().setHours(0, 0, 0, 0);
      const startOfLastReward = new Date(lastReward).setHours(0, 0, 0, 0);

      if (startOfToday > startOfLastReward) {
        // Award 5 tokens daily
        await ctx.db.patch(userProfile._id, {
          tokens: userProfile.tokens + 5,
          lastDailyRewardAt: now,
        });

        await ctx.db.insert("tokenTransactions", {
          userId: userId,
          amount: 5,
          type: "daily_reward",
          description: "Daily login bonus",
          createdAt: now,
        });

        userProfile = (await ctx.db.get(userProfile._id))!;
      }
    }

    return {
      ...authUser,
      ...userProfile,
    };
  },
});

export const updateTokens = mutation({
  args: {
    userId: v.id("users"),
    amount: v.number(),
    type: v.string(),
    description: v.string(),
    relatedGuideId: v.optional(v.id("guides")),
  },
  handler: async (ctx, args) => {
    let userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();

    if (!userProfile) {
      // Create user profile if it doesn't exist
      const profileId = await ctx.db.insert("userProfiles", {
        userId: args.userId,
        tokens: 1000,
        isPremium: false,
        lastDailyRewardAt: Date.now(),
        joinedAt: Date.now(),
      });
      userProfile = (await ctx.db.get(profileId))!;
    }

    const newTokens = Math.max(0, userProfile.tokens + args.amount);

    await ctx.db.patch(userProfile._id, {
      tokens: newTokens,
    });

    await ctx.db.insert("tokenTransactions", {
      userId: args.userId,
      amount: args.amount,
      type: args.type,
      description: args.description,
      relatedGuideId: args.relatedGuideId,
      createdAt: Date.now(),
    });

    return newTokens;
  },
});

export const getTokenHistory = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    return await ctx.db
      .query("tokenTransactions")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .order("desc")
      .take(50);
  },
});

export const viewer = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const authUser = await ctx.db.get(userId);
    if (!authUser) return null;

    const userProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    return {
      ...authUser,
      ...userProfile,
    };
  },
});

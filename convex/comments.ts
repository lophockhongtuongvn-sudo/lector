import { v } from "convex/values";
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getComments = query({
  args: { guideId: v.id("guides") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("comments")
      .withIndex("by_guide", (q) => q.eq("guideId", args.guideId))
      .order("desc")
      .collect();
  },
});

export const addComment = mutation({
  args: {
    guideId: v.id("guides"),
    content: v.string(),
    parentId: v.optional(v.id("comments")),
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

    return await ctx.db.insert("comments", {
      guideId: args.guideId,
      userId: authUser._id,
      userName: authUser.name || authUser.email || "Anonymous",
      content: args.content,
      parentId: args.parentId,
      createdAt: Date.now(),
    });
  },
});

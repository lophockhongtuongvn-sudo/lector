import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { auth } from "./auth";
import { Id } from "./_generated/dataModel";

export const getDogs = query({
    args: {},
    handler: async (ctx) => {
        const userId = await auth.getUserId(ctx);
        if (!userId) return [];

        return await ctx.db
            .query("dogs")
            .withIndex("by_owner", (q) => q.eq("ownerId", userId))
            .collect();
    },
});

export const getLeaderboard = query({
    args: { limit: v.number() },
    handler: async (ctx, args) => {
        const dogs = await ctx.db
            .query("dogs")
            .withIndex("by_points")
            .order("desc")
            .take(args.limit);

        // Fetch owner names
        const leaderboard = await Promise.all(
            dogs.map(async (dog) => {
                const owner = await ctx.db.get(dog.ownerId);
                return {
                    ...dog,
                    ownerName: owner?.name || "Unknown",
                };
            })
        );

        return leaderboard;
    },
});

export const createDog = mutation({
    args: {
        name: v.string(),
        breed: v.string(),
        age: v.number(),
        weight: v.optional(v.number()),
        bio: v.optional(v.string()),
        photoId: v.optional(v.id("_storage")),
    },
    handler: async (ctx, args) => {
        const userId = await auth.getUserId(ctx);
        if (!userId) throw new Error("Unauthorized");

        const dogId = await ctx.db.insert("dogs", {
            ...args,
            ownerId: userId,
            points: 0,
            createdAt: Date.now(),
        });

        return dogId;
    },
});

export const updateDogPoints = mutation({
    args: {
        dogId: v.id("dogs"),
        pointsToAdd: v.number(),
    },
    handler: async (ctx, args) => {
        const dog = await ctx.db.get(args.dogId);
        if (!dog) throw new Error("Dog not found");

        await ctx.db.patch(args.dogId, {
            points: dog.points + args.pointsToAdd,
        });
    },
});

export const deleteDog = mutation({
    args: { dogId: v.id("dogs") },
    handler: async (ctx, args) => {
        const userId = await auth.getUserId(ctx);
        if (!userId) throw new Error("Unauthorized");

        const dog = await ctx.db.get(args.dogId);
        if (!dog || dog.ownerId !== userId) throw new Error("Unauthorized");

        await ctx.db.delete(args.dogId);
    },
});

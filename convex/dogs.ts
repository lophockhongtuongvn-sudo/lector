import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { Id } from "./_generated/dataModel";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getDogs = query({
    args: {},
    handler: async (ctx) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) return [];

        return await ctx.db
            .query("dogs")
            .withIndex("by_owner", (q) => q.eq("ownerId", userId))
            .collect();
    },
});

export const getLeaderboard = query({
    args: {
        limit: v.number(),
        league: v.optional(v.number())
    },
    handler: async (ctx, args) => {
        const userId = await getAuthUserId(ctx);
        let dogs;
        if (args.league !== undefined) {
            dogs = await ctx.db
                .query("dogs")
                .withIndex("by_league_points", (q) => q.eq("league", args.league!))
                .order("desc")
                .take(args.limit);
        } else {
            dogs = await ctx.db
                .query("dogs")
                .withIndex("by_points")
                .order("desc")
                .take(args.limit);
        }

        // Fetch owner names and mark user's dogs
        const leaderboard = await Promise.all(
            dogs.map(async (dog) => {
                const owner = await ctx.db.get(dog.ownerId);
                return {
                    ...dog,
                    ownerName: owner?.name || owner?.email || "Người dùng",
                    isMine: userId ? dog.ownerId === userId : false,
                };
            })
        );

        // ALWAYS ensure user's dogs in this league are visible even if not in top N
        if (userId && args.league !== undefined) {
            const myDogsInLeague = await ctx.db
                .query("dogs")
                .withIndex("by_owner", (q) => q.eq("ownerId", userId))
                .filter(q => q.eq(q.field("league"), args.league))
                .collect();

            const leaderboardIds = new Set(dogs.map(d => d._id));

            for (const myDog of myDogsInLeague) {
                if (!leaderboardIds.has(myDog._id)) {
                    const owner = await ctx.db.get(myDog.ownerId);
                    leaderboard.push({
                        ...myDog,
                        ownerName: owner?.name || owner?.email || "Người dùng",
                        isMine: true,
                        isExtra: true
                    } as any);
                }
            }
        }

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
        const userId = await getAuthUserId(ctx);
        if (!userId) throw new Error("Unauthorized");

        const dogId = await ctx.db.insert("dogs", {
            ...args,
            ownerId: userId,
            points: 0,
            league: 0, // Start at Bronze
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
        const userId = await getAuthUserId(ctx);
        if (!userId) throw new Error("Unauthorized");

        const dog = await ctx.db.get(args.dogId);
        if (!dog || dog.ownerId !== userId) throw new Error("Unauthorized");

        await ctx.db.delete(args.dogId);
    },
});

export const processLeagueWeek = mutation({
    args: {},
    handler: async (ctx) => {
        // This should ideally be called by a scheduled job or an admin
        // Process leagues from highest to lowest to avoid promotion conflicts in same run
        for (let currentLeague = 9; currentLeague >= 0; currentLeague--) {
            const dogsInLeague = await ctx.db
                .query("dogs")
                .withIndex("by_league_points", (q) => q.eq("league", currentLeague))
                .order("desc")
                .collect();

            if (dogsInLeague.length === 0) continue;

            // Top 5 qualify for promotion
            const top5 = dogsInLeague.slice(0, 5);
            // Bottom 10 qualify for demotion (if there are enough dogs)
            const bottom10 = dogsInLeague.length > 20 ? dogsInLeague.slice(-10) : [];

            // Promote top 5
            if (currentLeague < 9) {
                for (const dog of top5) {
                    await ctx.db.patch(dog._id, {
                        league: currentLeague + 1,
                        points: 0 // Reset points for new week
                    });
                }
            } else {
                // Even for Challenger (top league), reset points
                for (const dog of top5) {
                    await ctx.db.patch(dog._id, { points: 0 });
                }
            }

            // Demote bottom 10
            if (currentLeague > 0) {
                for (const dog of bottom10) {
                    await ctx.db.patch(dog._id, {
                        league: currentLeague - 1,
                        points: 0
                    });
                }
            } else {
                for (const dog of bottom10) {
                    await ctx.db.patch(dog._id, { points: 0 });
                }
            }

            // Reset points for everyone else in this league
            const affectedIds = new Set([...top5.map(d => d._id), ...bottom10.map(d => d._id)]);
            for (const dog of dogsInLeague) {
                if (!affectedIds.has(dog._id)) {
                    await ctx.db.patch(dog._id, { points: 0 });
                }
            }
        }

        // Create a record for the completed season
        const lastSeason = await ctx.db.query("leagueSeasons").order("desc").first();
        const nextSeasonNumber = lastSeason ? lastSeason.seasonNumber + 1 : 1;
        await ctx.db.insert("leagueSeasons", {
            seasonNumber: nextSeasonNumber,
            startedAt: Date.now(),
            endsAt: Date.now() + 7 * 24 * 60 * 60 * 1000,
            isProcessed: false,
        });
    },
});

export const migrateDogsLeague = mutation({
    args: {},
    handler: async (ctx) => {
        const dogs = await ctx.db.query("dogs").collect();
        let count = 0;
        for (const dog of dogs) {
            if (dog.league === undefined || dog.league === null) {
                await ctx.db.patch(dog._id, { league: 0 });
                count++;
            }
        }
        return `Migrated ${count} dogs to league 0.`;
    },
});

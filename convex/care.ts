import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { auth } from "./auth";

export const getCareTasks = query({
    args: { dogId: v.optional(v.id("dogs")) },
    handler: async (ctx, args) => {
        const userId = await auth.getUserId(ctx);
        if (!userId) return [];

        if (args.dogId) {
            return await ctx.db
                .query("careTasks")
                .withIndex("by_dog", (q) => q.eq("dogId", args.dogId!))
                .collect();
        }

        return await ctx.db
            .query("careTasks")
            .withIndex("by_user", (q) => q.eq("userId", userId))
            .collect();
    },
});

export const createCareTask = mutation({
    args: {
        dogId: v.id("dogs"),
        title: v.string(),
        type: v.string(),
        description: v.optional(v.string()),
        frequency: v.string(),
    },
    handler: async (ctx, args) => {
        const userId = await auth.getUserId(ctx);
        if (!userId) throw new Error("Unauthorized");

        await ctx.db.insert("careTasks", {
            ...args,
            userId,
            isCompleted: false,
            createdAt: Date.now(),
        });
    },
});

export const toggleTaskCompletion = mutation({
    args: {
        taskId: v.id("careTasks"),
    },
    handler: async (ctx, args) => {
        const task = await ctx.db.get(args.taskId);
        if (!task) throw new Error("Task not found");

        const newStatus = !task.isCompleted;

        await ctx.db.patch(args.taskId, {
            isCompleted: newStatus,
            lastCompletedAt: newStatus ? Date.now() : task.lastCompletedAt,
        });
    },
});

export const deleteCareTask = mutation({
    args: { taskId: v.id("careTasks") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.taskId);
    },
});

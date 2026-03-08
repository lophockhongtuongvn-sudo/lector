import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getQuizzes = query({
    args: {},
    handler: async (ctx) => {
        return await ctx.db.query("quizzes").order("desc").collect();
    },
});

export const getQuiz = query({
    args: { id: v.id("quizzes") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.id);
    },
});

export const createQuiz = mutation({
    args: {
        title: v.string(),
        description: v.string(),
        questions: v.array(
            v.object({
                text: v.string(),
                options: v.array(v.string()),
                correctAnswerIndex: v.number(),
                explanation: v.string(),
            })
        ),
    },
    handler: async (ctx, args) => {
        const userId = await getAuthUserId(ctx);
        if (!userId) {
            throw new Error("You must be logged in to create a quiz");
        }

        const user = await ctx.db.get(userId);
        if (!user) {
            throw new Error("User not found");
        }

        const quizId = await ctx.db.insert("quizzes", {
            title: args.title,
            description: args.description,
            authorId: userId,
            authorName: user.name || user.email || "Anonymous",
            questions: args.questions,
            createdAt: Date.now(),
        });

        return quizId;
    },
});

import { mutation } from "./_generated/server";

export const migrateDogsLeague = mutation({
    args: {},
    handler: async (ctx) => {
        const dogs = await ctx.db.query("dogs").collect();
        let count = 0;
        for (const dog of dogs) {
            if ((dog as any).league === undefined) {
                await ctx.db.patch(dog._id, { league: 0 } as any);
                count++;
            }
        }
        return `Migrated ${count} dogs to league 0.`;
    },
});

import { query } from "./_generated/server";

export const dumpAllDogs = query({
    args: {},
    handler: async (ctx) => {
        const dogs = await ctx.db.query("dogs").collect();
        const users = await ctx.db.query("users").collect();

        return {
            dogCount: dogs.length,
            userCount: users.length,
            dogs: dogs.map(d => ({
                id: d._id,
                name: d.name,
                ownerId: d.ownerId,
                league: d.league,
                points: d.points
            })),
            users: users.map(u => ({
                id: u._id,
                name: u.name,
                email: u.email
            }))
        };
    }
});

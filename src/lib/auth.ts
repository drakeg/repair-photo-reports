import { betterAuth } from "better-auth";
import { Pool } from "pg";
export const db = new Pool({connectionString: process.env.DATABASE_URL});
export const auth = betterAuth({
 database: db,
 secret: process.env.BETTER_AUTH_SECRET,
 baseURL: process.env.BETTER_AUTH_URL,
 emailAndPassword: {enabled: true, disableSignUp: true},
});

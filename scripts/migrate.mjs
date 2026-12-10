import { Pool } from "pg";
import { getMigrations } from "better-auth/db/migration";
import { readFile } from "node:fs/promises";
const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!connectionString) throw new Error("Database connection required");
const pool = new Pool({connectionString});
const lock = await pool.connect();
try {
 await lock.query("SELECT pg_advisory_lock(73192741)");
 const migration = await getMigrations({database:pool,emailAndPassword:{enabled:true,disableSignUp:true}});
 await migration.runMigrations();
 await lock.query("BEGIN");
 await lock.query(await readFile(new URL("../migrations/001-shops.sql",import.meta.url),"utf8"));
 await lock.query("COMMIT");
 console.log("Database migrations complete");
} catch(e) {await lock.query("ROLLBACK"); throw e;}
finally {await lock.query("SELECT pg_advisory_unlock(73192741)");lock.release();await pool.end();}

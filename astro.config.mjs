import { defineConfig } from "astro/config";
import node from "@astrojs/node";
import vercel from "@astrojs/vercel";
export default defineConfig({
 output: "server",
 adapter: process.env.VERCEL === "1" || process.env.DEPLOY_TARGET === "vercel" ? vercel() : node({mode:"standalone"})
});

import process from "node:process";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const tmdbLocalApi = (env) => ({
  name: "tmdb-local-api",
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url?.startsWith("/api/movies")) return next();

      const apiKey = env.TMDB_API_KEY || process.env.TMDB_API_KEY;
      if (!apiKey) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({
          error: "TMDB_API_KEY is missing. Add it to the project's .env or .env.local file and restart the dev server.",
        }));
        return;
      }

      try {
        const requestUrl = new URL(req.url, "http://localhost");
        const endpoint = requestUrl.searchParams.get("endpoint");
        const query = requestUrl.searchParams.get("query");

        if (!endpoint || !endpoint.startsWith("/") || endpoint.includes("..")) {
          res.statusCode = 400;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "A valid TMDB endpoint is required." }));
          return;
        }

        const baseUrl = (env.TMDB_API_URL || "https://api.themoviedb.org/3").replace(/\/$/, "");
        const targetUrl = new URL(`${baseUrl}${endpoint}`);
        targetUrl.searchParams.set("api_key", apiKey);
        if (query) targetUrl.searchParams.set("query", query);

        const apiResponse = await fetch(targetUrl);
        const responseBody = await apiResponse.text();

        res.statusCode = apiResponse.status;
        res.setHeader("Content-Type", apiResponse.headers.get("content-type") || "application/json");
        res.setHeader("Cache-Control", "no-store");
        res.end(responseBody);
      } catch (error) {
        console.error("Local TMDB proxy failed:", error);
        res.statusCode = 502;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({ error: "Unable to reach TMDB. Check your connection and TMDB configuration." }));
      }
    });
  },
});

export default defineConfig(({ mode }) => {
  // Load server-side environment values without exposing them through import.meta.env.
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), tailwindcss(), tmdbLocalApi(env)],
  };
});

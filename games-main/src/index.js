import { generateSudoku } from "./sudoku/sudokuGenerator.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    let path = url.pathname;

    // API endpoint for sudoku puzzle generation
    if (path === "/api/sudoku") {
      const difficulty = url.searchParams.get("difficulty") || "medium";
      try {
        const puzzle = generateSudoku(difficulty);
        return new Response(JSON.stringify(puzzle), {
          status: 200,
          headers: { "content-type": "application/json" }
        });
      } catch (e) {
        return new Response("Error generating puzzle", { status: 500 });
      }
    }

    // Serve static assets from public folder
    if (path === "/") {
      path = "/index.html";
    }
    const assetPath = path.startsWith("/") ? path.slice(1) : path;
    try {
      const asset = await env.ASSETS.fetch(`https://dummy/${assetPath}`);
      if (asset && asset.status === 200) {
        const headers = new Headers(asset.headers);
        if (assetPath.endsWith(".html")) {
          headers.set("content-type", "text/html; charset=UTF-8");
        }
        return new Response(await asset.arrayBuffer(), { status: 200, headers });
      }
      return new Response("Not Found", { status: 404 });
    } catch (e) {
      return new Response("Error fetching asset", { status: 500 });
    }
  }
};
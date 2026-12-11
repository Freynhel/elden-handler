import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
	plugins: [react(), tailwindcss()],
	// GitHub Pages serves the site under the repository name.
	base: "/elden-handler/",
	resolve: {
		alias: { "@": path.resolve(import.meta.dirname, "./src") },
	},
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
	plugins: [react(), tailwindcss()],
	// GitHub Pages serves the site under the repository name.
	base: "/elden-handler/",
	build: {
		// Small item icons would otherwise be inlined as base64 into the main
		// bundle, where they cannot be lazy loaded.
		assetsInlineLimit: 0,
	},
	resolve: {
		alias: { "@": path.resolve(import.meta.dirname, "./src") },
	},
});

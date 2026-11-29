// @ts-check

import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import { satteriKatex } from "satteri-katex";

// https://astro.build/config
export default defineConfig({
	site: "https://nickymeuleman.netlify.app",
	redirects: {
		"/garden/[slug]": "/blog/[slug]",
	},
	image: {
		service: {
			entrypoint: "astro/assets/services/sharp",
			config: {
				limitInputPixels: false,
			},
		},
	},
	markdown: {
		syntaxHighlight: false,
		// syntax highlighting works with this commented out, but math stops working ofcourse
		processor: satteri({
			features: { math: true, rawHtml: true },
			mdastPlugins: [
				satteriKatex({
					strict: false,
					errorColor: "#feb2b2",
				}),
			],
		}),
	},
	integrations: [react(), expressiveCode(), mdx(), sitemap(), icon()],
	vite: {
		worker: {
			// allow dynamic import in webworker: https://github.com/vitejs/vite/issues/18585
			format: "es",
		},
		plugins: [tailwindcss()],
	},
});

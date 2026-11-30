// @ts-check

import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import { katexMath } from "$utils/katex-math.ts";

// https://astro.build/config
export default defineConfig({
	site: "https://nickymeuleman.netlify.app",
	redirects: {
		"/garden/[slug]": "/blog/[slug]",
	},
	fonts: [
		{
			name: "Source Sans 3",
			cssVariable: "--astro-font-sans",
			provider: fontProviders.google(),
			weights: ["200 900"],
			fallbacks: ["system-ui", "sans-serif"],
		},
		{
			name: "JetBrains Mono",
			cssVariable: "--astro-font-mono",
			provider: fontProviders.google(),
			weights: [400, 700],
			fallbacks: ["ui-monospace", "monospace"],
		},
	],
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
			features: { math: true },
			// satteri-katex causes syntax highlighting to stop working as it requires features: { rawHtml: true }
			// so I went Thanos-mode and did it myself
			mdastPlugins: [katexMath],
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

import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import { defineEcConfig } from "astro-expressive-code";

export default defineEcConfig({
	themes: ["night-owl"],
	plugins: [pluginLineNumbers()],
	defaultProps: { showLineNumbers: false },
	styleOverrides: {
		codeFontFamily: "var(--astro-font-mono)",
		uiFontFamily: "var(--astro-font-sans)",
	},
});

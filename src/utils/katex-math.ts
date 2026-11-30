import katex from "katex";
import { defineMdastPlugin } from "satteri";

const opts = { throwOnError: false, strict: false, errorColor: "#feb2b2" };

export const katexMath = defineMdastPlugin({
	name: "katex-math",
	inlineMath(node) {
		return {
			raw: katex.renderToString(node.value, opts),
			mdxExpressions: false,
		};
	},
	math(node) {
		return {
			raw: katex.renderToString(node.value, { ...opts, displayMode: true }),
			mdxExpressions: false,
		};
	},
});

# Personal website of Nicky Meuleman

todo:

check heading links in mdx posts `[thing](#heading)`
https://docs.astro.build/en/guides/upgrade-to/v6/#changed-markdown-heading-id-generation

---

since my last update, vite wasm support changed.
Take a look at the wasm usage, it has outdated usage like:

> // "ESM integration proposal for Wasm" is not supported currently. // Use vite-plugin-wasm or other community plugins to handle this. Alternatively, you can use `.wasm?init` or `.wasm?url`. // See https://vite.dev/guide/features.html#webassembly for more details.

---

Astro doesn't support ts7 yet.
But I use it, because "gotta go fast"

`astro check` is currently unsupported

> [ERROR] [check] astro check does not currently support TypeScript 7.0. To continue using astro check, install TypeScript 6 instead.

astro check will be deprecated in a future Astro release. Experimental support for type-checking Astro files with TypeScript 7.1+ is available through @astrojs/ts-content-mapper. See its README for setup instructions:
https://github.com/withastro/astro/tree/main/packages/language-tools/ts-content-mapper#usage
[ELIFECYCLE] Command failed with exit code 1.

So, removing `astro check` before `astro build`, yolo and stuff.

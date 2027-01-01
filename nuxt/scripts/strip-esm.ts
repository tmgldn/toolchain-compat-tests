import fs from "node:fs/promises";

// Post-build HTML rewrite, same trick as nextjs/scripts/inject-next-boilerplate-polyfill.ts.
// Nuxt hardcodes `module: true` for entry scripts, so the emitted HTML always
// points at ES modules; rewrite it to load the IIFE bundle as a classic script.

for (const outDir of ["./.output/public", "./dist"]) {
	let files: string[] = [];
	try {
		files = await fs.readdir(outDir, { recursive: true });
	} catch {
		// No static output directory; nothing to rewrite.
	}

	for (const file of files) {
		if (!file.endsWith(".html")) continue;

		const path = `${outDir}/${file}`;
		let html = await fs.readFile(path, "utf8");

		// Import maps and modulepreload links only exist to support ES modules.
		html = html
			.replace(
				/<script type="module" src="([^"]+)"[^>]*><\/script>/g,
				'<script defer src="$1"></script>',
			)
			.replace(/<script type="importmap">[\s\S]*?<\/script>/g, "")
			.replace(/<link[^>]*rel="modulepreload"[^>]*>/g, "");

		await fs.writeFile(path, html);
	}
}

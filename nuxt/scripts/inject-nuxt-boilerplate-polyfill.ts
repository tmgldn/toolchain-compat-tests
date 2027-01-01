import fs from "node:fs/promises";

const POLYFILL = `
if (!this.globalThis) { this.globalThis = this }

if (!Object.hasOwn) {
  Object.hasOwn = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
}
`;

for (const outDir of ["./.output/public", "./dist"]) {
	for (const file of await fs.readdir(outDir, { recursive: true })) {
		if (!file.endsWith(".html")) continue;

		const path = `${outDir}/${file}`;
		const html = await fs.readFile(path, "utf8");

		await fs.writeFile(
			path,
			html.replace("<script", `<script>${POLYFILL}</script><script`),
		);
	}
}

import fs from "node:fs/promises";

const POLYFILL = `
if (!this.globalThis) { this.globalThis = this }

${await fs.readFile("./scripts/polyfills/web-streams-polyfill.js.txt")}
${await fs.readFile("./scripts/polyfills/web-components.js.txt")}
`;

for (const file of await fs.readdir("./out", { recursive: true })) {
	if (!file.endsWith(".html")) continue;

	const path = `./out/${file}`;
	const html = await fs.readFile(path, "utf8");

	await fs.writeFile(
		path,
		html.replace("<script", `<script>${POLYFILL}</script><script`),
	);
}

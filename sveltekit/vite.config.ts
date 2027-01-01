import adapterAuto from "@sveltejs/adapter-auto";
import adapterStatic from "@sveltejs/adapter-static";
import { sveltekit } from "@sveltejs/kit/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
	// Set STATIC_BASE (e.g. "/sveltekit") to build a static site served from that subpath.
	const staticBase = loadEnv(mode, false, "STATIC_").STATIC_BASE as
		| `/${string}`
		| undefined;

	return {
		plugins: [
			sveltekit({
				compilerOptions: {
					// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes("node_modules") ? undefined : true,
				},

				// adapter-auto only supports some environments, see https://svelte.dev/docs/kit/adapter-auto for a list.
				// If your environment is not supported, or you settled on a specific environment, switch out the adapter.
				// See https://svelte.dev/docs/kit/adapters for more information about adapters.
				adapter: staticBase ? adapterStatic() : adapterAuto(),

				...(staticBase ? { paths: { base: staticBase } } : {}),

				// Emit a single IIFE bundle inlined into the HTML as a classic script,
				// so the app does not require ES module support in the browser.
				output: { bundleStrategy: "inline" },
			}),
		],
		environments: {
			client: {
				build: { target: "es2015" },
			},
		},
	};
});

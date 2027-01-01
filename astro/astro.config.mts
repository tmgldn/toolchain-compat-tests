// @ts-check
import { defineConfig } from "astro/config";

// Set STATIC_BASE (e.g. "/astro") to build for serving from that subpath.
const staticBase = process.env.STATIC_BASE;

// https://astro.build/config
export default defineConfig({
	...(staticBase ? { base: staticBase } : {}),
	vite: {
		plugins: [
			{
				name: "remove-module",
				apply: "build",
				transformIndexHtml: (html: string) => {
					console.log(html);
					return html
						.replace(/\s+type=["']module["']/g, "")
						.replace(/\s+crossorigin(?:=["'][^"']*["'])?/g, "");
				},
			},
		],
		environments: {
			client: {
				build: {
					target: "es2015",
					rolldownOptions: {
						output: {
							format: "iife",
							name: "App",
							codeSplitting: false,
						},
					},
				},
			},
		},
	},
});

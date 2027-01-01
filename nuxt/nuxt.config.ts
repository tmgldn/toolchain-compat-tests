// https://nuxt.com/docs/api/configuration/nuxt-config
const staticBase = process.env.STATIC_BASE;

export default defineNuxtConfig({
	compatibilityDate: "2025-07-15",
	devtools: { enabled: true },
	css: ["~/assets/css/main.css"],
	...(staticBase ? { app: { baseURL: `${staticBase}/` } } : {}),
	vite: {
		environments: {
			client: {
				build: {
					target: "es2015",
					minify: "terser",
					rolldownOptions: {
						output: {
							// One classic-script bundle with all imports inlined,
							// so the output contains no ES module syntax.
							format: "iife",
							name: "NuxtApp",
							inlineDynamicImports: true,
						},
					},
				},
			},
		},
	},
});

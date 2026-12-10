import { defineConfig } from "oxfmt";

// Read by both `bun fmt` and oxfmt (editor integration via the oxc extension).
export default defineConfig({
	useTabs: true,
	tabWidth: 4,
	sortPackageJson: true,
	// Formats .astro files via prettier-plugin-astro (needs @astrojs/compiler-rs).
	astro: true,
	// Formats .svelte files via prettier-plugin-svelte (needs svelte).
	svelte: true,
	ignorePatterns: [
		// Generated
		"emdash-env.d.ts",
		"worker-configuration.d.ts",
		".astro",
		// Vendored EmDash agent skills; refresh from the EmDash templates instead of editing.
		".agents/skills",
	],
});

import { defineConfig } from "oxlint";

export default defineConfig({
	plugins: ["typescript", "jsx-a11y", "import", "unicorn", "oxc"],
	categories: {
		correctness: "error",
		suspicious: "warn",
		perf: "warn",
	},
	env: {
		browser: true,
		es2024: true,
	},
	rules: {
		"no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
		"import/no-unassigned-import": ["warn", { allow: ["**/*.css"] }],
	},
	ignorePatterns: [
		"dist",
		".astro",
		".wrangler",
		"emdash-env.d.ts",
		"worker-configuration.d.ts",
		".agents/skills",
	],
});

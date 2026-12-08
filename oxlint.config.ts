import { defineConfig } from "oxlint";

export default defineConfig({
	plugins: ["typescript", "react", "jsx-a11y", "import", "unicorn", "oxc"],
	categories: {
		correctness: "error",
		suspicious: "warn",
		perf: "warn",
	},
	env: {
		browser: true,
		es2024: true,
	},
	settings: {
		react: { version: "19" },
	},
	rules: {
		"no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
		"react/react-in-jsx-scope": "off",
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

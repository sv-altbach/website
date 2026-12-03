import { defineConfig } from "oxfmt";

// Read by both `bun fmt` and oxfmt (editor integration via the oxc extension).
export default defineConfig({
	useTabs: true,
	tabWidth: 4,
	sortPackageJson: true,
	ignorePatterns: ["src/routeTree.gen.ts"],
});

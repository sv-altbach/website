import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import svelte from "@astrojs/svelte";
import { d1, r2 } from "@emdash-cms/cloudflare";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
	site: "https://next.svaltbach.de",
	// EmDash content is queried at request time, so every page is server-rendered.
	output: "server",
	adapter: cloudflare(),
	image: {
		layout: "constrained",
		responsiveStyles: true,
	},
	integrations: [
		// Required by EmDash: the admin UI is a React app and won't hydrate without it.
		react(),
		// Interactive components for the public site are written in Svelte.
		svelte(),
		emdash({
			database: d1({ binding: "DB", session: "auto", coalesce: true }),
			storage: r2({ binding: "MEDIA" }),
			// German admin UI for the club's editors (English stays available).
			admin: { siteName: "SV Altbach", locales: ["en", "de"] },
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
	devToolbar: { enabled: false },
});

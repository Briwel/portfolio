/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				bg: "var(--playground-bg)",
				sheet: "var(--pop-white)",
				"sheet-2": "var(--sheet-2)",
				ink: "var(--ink)",
				"ink-2": "var(--ink-soft)",
				muted: "var(--ink-soft)",
				line: "var(--line)",
				"line-soft": "var(--line)",
				accent: "var(--pop-yellow)",
				blue: "var(--pop-blue)",
				stamp: "var(--pop-pink)",
				"pop-yellow": "var(--pop-yellow)",
				"pop-blue": "var(--pop-blue)",
				"pop-pink": "var(--pop-pink)",
				"pop-mint": "var(--pop-mint)",
				"pop-orange": "var(--pop-orange)",
			},
			fontFamily: {
				sans: ["DM Sans", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
				display: ["Bricolage Grotesque", "DM Sans", "sans-serif"],
				mono: ["DM Sans", "system-ui", "sans-serif"],
			},
			boxShadow: {
				pop: "6px 6px 0 #111",
				"pop-sm": "4px 4px 0 #111",
			},
			maxWidth: {
				shell: "90rem",
			},
		},
	},
	plugins: [],
};

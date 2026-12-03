/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				bg: "var(--bg)",
				sheet: "var(--sheet)",
				"sheet-2": "var(--sheet-2)",
				ink: "var(--ink)",
				"ink-2": "var(--ink-2)",
				muted: "var(--muted)",
				line: "var(--line)",
				"line-soft": "var(--line-soft)",
				accent: "var(--accent)",
				blue: "var(--blue)",
				stamp: "var(--stamp)",
			},
			fontFamily: {
				sans: ["Archivo", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
				display: ['"Archivo Black"', "Archivo", "Arial Black", "sans-serif"],
				mono: ['"Space Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
			},
			maxWidth: {
				shell: "90rem",
			},
		},
	},
	plugins: [],
};

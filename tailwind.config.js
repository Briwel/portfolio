/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				canvas: "var(--canvas)",
				surface: "var(--surface)",
				"surface-2": "var(--surface-2)",
				ink: "var(--ink)",
				soft: "var(--soft)",
				muted: "var(--muted)",
				line: "var(--line)",
				"line-strong": "var(--line-strong)",
				accent: "var(--accent)",
				"accent-ink": "var(--accent-ink)",
			},
			fontFamily: {
				display: ['"Instrument Serif"', "Georgia", "serif"],
				sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
				mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
			},
			maxWidth: {
				shell: "90rem",
			},
			transitionTimingFunction: {
				smooth: "cubic-bezier(0.22, 0.61, 0.36, 1)",
			},
		},
	},
	plugins: [],
};

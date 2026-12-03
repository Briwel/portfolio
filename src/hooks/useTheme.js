import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "bd-theme";

function getInitialTheme() {
	if (typeof window === "undefined") return "light";
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === "dark" || saved === "light") return saved;
	} catch {
		/* stockage indisponible */
	}
	return "light";
}

export default function useTheme() {
	const [theme, setTheme] = useState(getInitialTheme);

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
		try {
			window.localStorage.setItem(STORAGE_KEY, theme);
		} catch {
			/* stockage indisponible */
		}
	}, [theme]);

	const toggle = useCallback(() => {
		setTheme((current) => (current === "dark" ? "light" : "dark"));
	}, []);

	return { theme, toggle };
}

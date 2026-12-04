import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "bd-mode";

function getInitialMode() {
	if (typeof window === "undefined") return "light";
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === "light" || saved === "paper") return "light";
		if (saved === "dark" || saved === "cyanotype") return "dark";
	} catch {
		/* stockage indisponible */
	}
	return "light";
}

export default function useMode() {
	const [mode, setMode] = useState(getInitialMode);

	useEffect(() => {
		const root = document.documentElement;
		root.dataset.mode = mode;
		try {
			window.localStorage.setItem(STORAGE_KEY, mode);
		} catch {
			/* stockage indisponible */
		}
		window.dispatchEvent(new Event("bd:themechange"));
	}, [mode]);

	const toggle = useCallback(() => {
		setMode((current) => (current === "dark" ? "light" : "dark"));
	}, []);

	return { mode, setMode, toggle };
}

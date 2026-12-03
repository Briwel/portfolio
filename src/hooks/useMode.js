import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "bd-mode";

function getInitialMode() {
	if (typeof window === "undefined") return "paper";
	try {
		const saved = window.localStorage.getItem(STORAGE_KEY);
		if (saved === "cyanotype" || saved === "paper") return saved;
	} catch {
		/* stockage indisponible */
	}
	return "paper";
}

/**
 * Deux rendus : "paper" (plan sur papier) et "cyanotype" (tirage bleu).
 */
export default function useMode() {
	const [mode, setMode] = useState(getInitialMode);

	useEffect(() => {
		const root = document.documentElement;
		if (mode === "cyanotype") {
			root.dataset.mode = "cyanotype";
		} else {
			delete root.dataset.mode;
		}
		try {
			window.localStorage.setItem(STORAGE_KEY, mode);
		} catch {
			/* stockage indisponible */
		}
	}, [mode]);

	const toggle = useCallback(() => {
		setMode((current) => (current === "cyanotype" ? "paper" : "cyanotype"));
	}, []);

	return { mode, setMode, toggle };
}

import { useEffect, useRef, useState } from "react";

/** Compteur animé déclenché à l'entrée dans le viewport. */
export default function CountUp({ to, duration = 1100, className = "" }) {
	const ref = useRef(null);
	const [value, setValue] = useState(0);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const reduced =
			typeof window !== "undefined" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches;

		if (reduced || typeof IntersectionObserver === "undefined") {
			setValue(to);
			return;
		}

		let raf;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				const start = performance.now();
				const tick = (now) => {
					const progress = Math.min(1, (now - start) / duration);
					const eased = 1 - Math.pow(1 - progress, 3);
					setValue(Math.round(to * eased));
					if (progress < 1) raf = requestAnimationFrame(tick);
				};
				raf = requestAnimationFrame(tick);
			},
			{ threshold: 0.4 },
		);

		observer.observe(el);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(raf);
		};
	}, [to, duration]);

	return (
		<span ref={ref} className={className}>
			{String(value).padStart(2, "0")}
		</span>
	);
}

import { useEffect, useRef, useState } from "react";

/**
 * Révèle son contenu à l'entrée dans le viewport.
 * Un filet de sécurité révèle aussi les blocs qu'un saut de navigation
 * (ancre directe) aurait fait défiler sans les traverser.
 */
export default function Reveal({
	as: Tag = "div",
	delay = 0,
	className = "",
	children,
	...props
}) {
	const ref = useRef(null);
	const shown = useRef(false);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const reveal = () => {
			if (shown.current) return;
			shown.current = true;
			setVisible(true);
		};

		if (typeof IntersectionObserver === "undefined") {
			reveal();
			return;
		}

		const check = () => {
			if (shown.current) return;
			const rect = el.getBoundingClientRect();
			if (rect.top < window.innerHeight * 0.96) reveal();
		};

		let raf = 0;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) reveal();
			},
			{ rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
		);
		observer.observe(el);
		check();

		const onScroll = () => {
			if (shown.current) return;
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(check);
		};
		window.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", onScroll);
			cancelAnimationFrame(raf);
		};
	}, []);

	return (
		<Tag
			ref={ref}
			data-visible={visible}
			style={{ "--delay": `${delay}ms` }}
			className={`reveal ${className}`}
			{...props}
		>
			{children}
		</Tag>
	);
}

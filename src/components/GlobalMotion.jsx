import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Preloader({ onComplete }) {
	const [progress, setProgress] = useState(0);

	useEffect(() => {
		const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
			? 160
			: 1650;
		const start = performance.now();
		let frame;
		const update = (now) => {
			const next = Math.min(100, Math.round(((now - start) / duration) * 100));
			setProgress(next);
			if (next >= 100) {
				window.setTimeout(onComplete, 120);
				return;
			}
			frame = requestAnimationFrame(update);
		};
		frame = requestAnimationFrame(update);
		return () => cancelAnimationFrame(frame);
	}, [onComplete]);

	return (
		<motion.div
			className="screen-curtain"
			initial={{ yPercent: 0 }}
			exit={{ yPercent: -100 }}
			transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
			aria-hidden="true"
		>
			<div className="w-full max-w-5xl px-6">
				<p className="label-strong">SALLE DE PROJECTION / BD</p>
				<p className="curtain-name mt-6" aria-label="Briwel Dodaho">
					{"BRIWEL".split("").map((letter, index) => (
						<span className="curtain-letter" style={{ "--letter-index": index }} key={`b-${index}`}>
							{letter}
						</span>
					))}
					<br />
					{"DODAHO".split("").map((letter, index) => (
						<span className="curtain-letter" style={{ "--letter-index": index + 6 }} key={`d-${index}`}>
							{letter}
						</span>
					))}
				</p>
				<div className="mt-8 h-px w-full bg-white/20">
					<div className="h-px bg-accent transition-[width] duration-100" style={{ width: `${progress}%` }} />
				</div>
				<div className="mt-3 flex justify-between font-mono text-[10px] tracking-[0.16em] text-white/60">
					<span>CHARGEMENT DES SÉQUENCES</span>
					<span>{String(progress).padStart(3, "0")}%</span>
				</div>
			</div>
		</motion.div>
	);
}

function CustomCursor() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
		setVisible(true);
	}, []);

	useEffect(() => {
		if (!visible) return;
		const cursor = document.querySelector(".custom-cursor");
		if (!cursor) return;
		const onMove = (event) => {
			gsap.to(cursor, {
				x: event.clientX,
				y: event.clientY,
				duration: 0.18,
				ease: "power2.out",
				overwrite: true,
			});
			const target = event.target.closest("a, button, [data-cursor]");
			cursor.dataset.active = target ? "true" : "false";
			cursor.dataset.kind =
				target?.getAttribute("data-cursor") ||
				(target?.tagName === "BUTTON" ? "button" : "link");
		};
		window.addEventListener("pointermove", onMove, { passive: true });
		return () => window.removeEventListener("pointermove", onMove);
	}, [visible]);

	return visible ? <div className="custom-cursor" aria-hidden="true" /> : null;
}

export default function GlobalMotion() {
	const [loading, setLoading] = useState(true);
	const finishLoading = useCallback(() => setLoading(false), []);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const lenis = new Lenis({
			duration: 1.05,
			smoothWheel: true,
			syncTouch: true,
			syncTouchLerp: 0.075,
			touchMultiplier: 1.15,
			anchors: { offset: -72 },
		});
		lenis.on("scroll", ScrollTrigger.update);
		let frame;
		const raf = (time) => {
			lenis.raf(time);
			frame = requestAnimationFrame(raf);
		};
		frame = requestAnimationFrame(raf);
		return () => {
			cancelAnimationFrame(frame);
			lenis.destroy();
		};
	}, []);

	useEffect(() => {
		const code = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
		let entered = [];
		let timeout;
		const onKeyDown = (event) => {
			entered = [...entered, event.key].slice(-code.length);
			if (entered.join(",") !== code.join(",")) return;
			document.documentElement.classList.add("easter-egg");
			window.clearTimeout(timeout);
			timeout = window.setTimeout(() => {
				document.documentElement.classList.remove("easter-egg");
			}, 4500);
			entered = [];
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.removeEventListener("keydown", onKeyDown);
			window.clearTimeout(timeout);
		};
	}, []);

	return (
		<>
			<CustomCursor />
			<AnimatePresence>
				{loading && <Preloader key="preloader" onComplete={finishLoading} />}
			</AnimatePresence>
		</>
	);
}

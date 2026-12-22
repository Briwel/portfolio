import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SECTION_COLORS = {
	accueil: "#FFD60A",
	projets: "#2342FF",
	moi: "#FF5C8A",
	"parlons-en": "#00D18F",
};

function Preloader({ onComplete }) {
	useEffect(() => {
		const timer = window.setTimeout(() => {
			window.dispatchEvent(new Event("bd:launch"));
			onComplete();
		}, 850);
		return () => window.clearTimeout(timer);
	}, [onComplete]);

	return (
		<motion.div
			className="play-preloader"
			exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.4 } }}
			aria-label="Chargement"
		>
			<motion.span
				className="play-preloader__badge"
				animate={{ y: [0, -18, 0], rotate: [0, -8, 8, 0] }}
				transition={{ duration: 0.65, ease: "easeOut" }}
			>
				BD
			</motion.span>
		</motion.div>
	);
}

export default function GlobalMotion() {
	const [loading, setLoading] = useState(true);
	const [confettiKey, setConfettiKey] = useState(0);
	const cursorRef = useRef(null);
	const activeSection = useRef("accueil");
	const finishLoading = useCallback(() => setLoading(false), []);

	useEffect(() => {
		const lenis = new Lenis({
			duration: 0.95,
			smoothWheel: true,
			syncTouch: false,
		});
		lenis.on("scroll", ScrollTrigger.update);
		const updateLenis = (time) => lenis.raf(time * 1000);
		gsap.ticker.add(updateLenis);
		gsap.ticker.lagSmoothing(0);

		const stopScroll = () => lenis.stop();
		const resumeScroll = () => lenis.start();
		window.addEventListener("bd:modal-open", stopScroll);
		window.addEventListener("bd:modal-close", resumeScroll);

		return () => {
			lenis.off("scroll", ScrollTrigger.update);
			gsap.ticker.remove(updateLenis);
			window.removeEventListener("bd:modal-open", stopScroll);
			window.removeEventListener("bd:modal-close", resumeScroll);
			lenis.destroy();
		};
	}, []);

	useEffect(() => {
		const root = document.documentElement;
		const updateColor = () => {
			const color = root.dataset.mode === "dark"
				? "#0E1022"
				: SECTION_COLORS[activeSection.current];
			gsap.to(root, { "--playground-bg": color, duration: 0.55, ease: "power2.out", overwrite: "auto" });
		};
		const sections = Object.keys(SECTION_COLORS)
			.map((id) => document.getElementById(id))
			.filter(Boolean);
		const observer = new IntersectionObserver(() => {
			const center = window.innerHeight / 2;
			const section = sections.find((item) => {
				const bounds = item.getBoundingClientRect();
				return bounds.top <= center && bounds.bottom >= center;
			});
			if (section && activeSection.current !== section.id) {
				activeSection.current = section.id;
				updateColor();
			}
		}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
		sections.forEach((section) => observer.observe(section));
		const themeChange = () => updateColor();
		window.addEventListener("bd:themechange", themeChange);
		updateColor();

		return () => {
			observer.disconnect();
			window.removeEventListener("bd:themechange", themeChange);
		};
	}, []);

	useEffect(() => {
		const cursor = cursorRef.current;
		const finePointer = window.matchMedia("(pointer: fine)");
		if (!cursor || !finePointer.matches) return undefined;

		const onMove = (event) => {
			gsap.to(cursor, { x: event.clientX, y: event.clientY, duration: 0.18, ease: "power2.out" });
		};
		const onOver = (event) => {
			const target = event.target.closest("[data-cursor]");
			cursor.dataset.kind = target?.dataset.cursor || "";
			cursor.textContent = target?.dataset.cursor === "project"
				? "Swipe"
				: target?.dataset.cursor === "link" ? "↗" : "";
		};
		window.addEventListener("pointermove", onMove);
		document.addEventListener("pointerover", onOver);
		return () => {
			window.removeEventListener("pointermove", onMove);
			document.removeEventListener("pointerover", onOver);
		};
	}, []);

	useEffect(() => {
		const haptic = (event) => {
			if (event.target.closest("button, a, [data-haptic]")) {
				window.navigator.vibrate?.(10);
			}
		};
		const celebrate = () => setConfettiKey((key) => key + 1);
		document.addEventListener("click", haptic);
		window.addEventListener("bd:contact-success", celebrate);
		return () => {
			document.removeEventListener("click", haptic);
			window.removeEventListener("bd:contact-success", celebrate);
		};
	}, []);

	return (
		<>
			<AnimatePresence>{loading && <Preloader key="preloader" onComplete={finishLoading} />}</AnimatePresence>
			<div className="custom-cursor" ref={cursorRef} aria-hidden="true" />
			{confettiKey > 0 && (
				<div className="confetti-burst" key={confettiKey} aria-hidden="true">
					{Array.from({ length: 28 }, (_, index) => (
						<span
							key={index}
							style={{
								"--i": index,
								"--delay": `${index * 8}ms`,
								"--x": `${(index - 14) * 4.5}vw`,
								"--y": `-${25 + (index % 5) * 7}vh`,
								"--rotation": `${index * 45}deg`,
							}}
						/>
					))}
				</div>
			)}
		</>
	);
}

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile } from "../data/content";
import Ticker from "./Ticker";

const disciplines = ["FRONTEND", "BACKEND", "BASE DE DONNÉES", "MOBILE"];

function MagneticLink({ href, children, className = "", download = false }) {
	const ref = useRef(null);

	const move = (event) => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
		const bounds = ref.current?.getBoundingClientRect();
		if (!bounds) return;
		const x = (event.clientX - bounds.left - bounds.width / 2) * 0.1;
		const y = (event.clientY - bounds.top - bounds.height / 2) * 0.1;
		ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
	};

	const reset = () => {
		if (ref.current) ref.current.style.transform = "";
	};

	return (
		<a
			ref={ref}
			href={href}
			download={download}
			onPointerMove={move}
			onPointerLeave={reset}
			className={className}
		>
			{children}
		</a>
	);
}

export default function Hero() {
	const [disciplineIndex, setDisciplineIndex] = useState(0);
	const [tiltEnabled, setTiltEnabled] = useState(false);
	const [tiltMessage, setTiltMessage] = useState("");
	const heroRef = useRef(null);
	const tiltListener = useRef(null);

	useEffect(() => {
		const interval = window.setInterval(() => {
			setDisciplineIndex((index) => (index + 1) % disciplines.length);
		}, 2200);
		return () => {
			window.clearInterval(interval);
			if (tiltListener.current) {
				window.removeEventListener("deviceorientation", tiltListener.current);
			}
		};
	}, []);

	const requestTilt = async () => {
		const orientation = window.DeviceOrientationEvent;
		if (!orientation) {
			setTiltMessage("GLISSEZ SUR LE NOM POUR LE FAIRE RÉAGIR");
			return;
		}
		if (typeof orientation.requestPermission === "function") {
			try {
				const permission = await orientation.requestPermission();
				if (permission !== "granted") {
					setTiltMessage("CAPTEUR REFUSÉ — LE GESTE TACTILE RESTE ACTIF");
					return;
				}
			} catch {
				setTiltMessage("CAPTEUR INDISPONIBLE — LE GESTE TACTILE RESTE ACTIF");
				return;
			}
		}
		const onOrientation = (event) => {
			const x = Math.max(-6, Math.min(6, (event.gamma || 0) / 8));
			const y = Math.max(-4, Math.min(4, (event.beta || 0) / 12));
			heroRef.current?.style.setProperty("--tilt-x", `${x}px`);
			heroRef.current?.style.setProperty("--tilt-y", `${y}px`);
		};
		if (tiltListener.current) {
			window.removeEventListener("deviceorientation", tiltListener.current);
		}
		tiltListener.current = onOrientation;
		window.addEventListener("deviceorientation", onOrientation);
		setTiltEnabled(true);
		setTiltMessage("INCLINEZ VOTRE TÉLÉPHONE");
	};

	const moveLetters = (event) => {
		const scale = event.pointerType === "touch" ? 5 : 9;
		event.currentTarget.querySelectorAll(".letter-mask").forEach((letter) => {
			const bounds = letter.getBoundingClientRect();
			const dx = event.clientX - (bounds.left + bounds.width / 2);
			const dy = event.clientY - (bounds.top + bounds.height / 2);
			const distance = Math.hypot(dx, dy);
			const force = Math.max(0, 1 - distance / 140) * scale;
			letter.style.transform = `translate3d(${-dx * force / 100}px, ${-dy * force / 100}px, 0)`;
		});
	};

	const resetLetters = (event) => {
		event.currentTarget.querySelectorAll(".letter-mask").forEach((letter) => {
			letter.style.transform = "";
		});
	};

	const renderName = (name) =>
		name.split("").map((letter, index) => (
			<span className="letter-mask" key={`${name}-${index}`} aria-hidden="true">
				<span className="hero-letter" style={{ "--letter-index": index }}>
					{letter === " " ? "\u00a0" : letter}
				</span>
			</span>
		));

	return (
		<section
			id="intro"
			ref={heroRef}
			className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20"
		>
			<div className="wrap flex flex-1 flex-col justify-between">
				<div className="flex items-center justify-between border-b border-line py-3">
					<span className="label">PORTFOLIO INDÉPENDANT / COTONOU</span>
					<span className="label">BD — SÉLECTION 2026</span>
				</div>

				<div className="py-12 sm:py-16 lg:py-20">
					<p className="mb-5 flex items-center gap-3 label-strong">
						<span className="inline-block h-2 w-2 animate-pulse bg-accent" />
						DÉVELOPPEUR FULL-STACK — FRONTEND / BACKEND / DATA / MOBILE
					</p>

					<h1
						className="t-hero"
						onPointerMove={moveLetters}
						onPointerLeave={resetLetters}
						style={{
							transform: "translate3d(var(--tilt-x, 0px), var(--tilt-y, 0px), 0)",
							transition: "transform 300ms cubic-bezier(.2,.8,.2,1)",
						}}
					>
						<span className="block whitespace-nowrap" aria-label="Briwel">
							{renderName("BRIWEL")}
						</span>
						<span
							className="block whitespace-nowrap text-accent"
							aria-label="Dodaho"
						>
							{renderName("DODAHO")}
						</span>
					</h1>

					<div className="mt-8 flex flex-wrap items-end justify-between gap-6">
						<div aria-label="Frontend, backend, base de données et mobile">
							<p className="label">CONCEPTION À DÉPLOIEMENT</p>
							<p
								key={disciplines[disciplineIndex]}
								className="mt-2 font-mono text-lg uppercase tracking-[0.12em] text-ink sm:text-2xl"
							>
								{disciplines[disciplineIndex]}
							</p>
						</div>
						<p className="max-w-md text-sm leading-relaxed text-ink-2 sm:text-base">
							{profile.tagline}
						</p>
					</div>
				</div>

				<div className="flex flex-wrap items-center gap-3 border-t border-line py-5">
					<MagneticLink href="#livrables" className="btn-primary">
						VOIR LES LIVRABLES <ArrowDown className="h-4 w-4" />
					</MagneticLink>
					<MagneticLink href={profile.cv} download className="btn">
						TÉLÉCHARGER LE CV <ArrowUpRight className="h-4 w-4" />
					</MagneticLink>
					<button
						type="button"
						onClick={requestTilt}
						className="ml-auto min-h-11 border-b border-line px-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent lg:hidden"
					>
						{tiltEnabled ? "INCLINAISON ACTIVE" : "ACTIVER L'INCLINAISON"}
					</button>
				</div>
				{tiltMessage && (
					<p className="pb-2 text-right label" aria-live="polite">{tiltMessage}</p>
				)}
			</div>
			<Ticker />
		</section>
	);
}

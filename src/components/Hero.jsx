import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "../data/content";
import usePhysicsStickers from "./PhysicsStickers";

function haptic() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

function MagneticLink({ href, children, className = "", download = false }) {
	const ref = useRef(null);

	const move = (event) => {
		if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
		const bounds = ref.current?.getBoundingClientRect();
		if (!bounds) return;
		ref.current.style.transform = `translate3d(${(event.clientX - bounds.left - bounds.width / 2) * 0.08}px, ${(event.clientY - bounds.top - bounds.height / 2) * 0.08}px, 0)`;
	};

	return (
		<motion.a
			ref={ref}
			href={href}
			download={download}
			onPointerMove={move}
			onPointerLeave={() => { if (ref.current) ref.current.style.transform = ""; }}
			onClick={haptic}
			whileTap={{ scale: 0.96, y: 3 }}
			className={className}
		>
			{children}
		</motion.a>
	);
}

export default function Hero() {
	const [sensorStatus, setSensorStatus] = useState("");
	const [confetti, setConfetti] = useState(false);
	const { stageRef, canvasRef, enableSensors, labels } = usePhysicsStickers(setSensorStatus);

	useEffect(() => {
		const onLaunch = () => {
			setConfetti(true);
			window.setTimeout(() => setConfetti(false), 1300);
		};
		window.addEventListener("bd:launch", onLaunch);
		return () => window.removeEventListener("bd:launch", onLaunch);
	}, []);

	return (
		<section
			id="accueil"
			className="pop-section section-hero relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pt-28"
			data-pop-color="#FFD60A"
		>
			<div className="hero-doodle hero-sun" aria-hidden="true">✳</div>
			<div className="hero-doodle hero-spark" aria-hidden="true">✦</div>
			<div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-8 lg:grid-cols-12">
				<div className="lg:col-span-7">
					<motion.p
						className="mb-5 inline-flex items-center gap-2 rounded-full border-[3px] border-[#111] bg-white px-4 py-2 text-sm font-bold shadow-pop-sm"
						initial={{ rotate: -3, scale: 0.8, opacity: 0 }}
						animate={{ rotate: 2, scale: 1, opacity: 1 }}
						transition={{ type: "spring", stiffness: 220, damping: 12, delay: 0.12 }}
					>
						<Sparkles size={17} /> Cotonou, Bénin
					</motion.p>
					<h1 className="play-title max-w-4xl text-[clamp(3.2rem,10vw,8.5rem)] leading-[0.91] tracking-[-0.065em]">
						Salut, moi c&apos;est <span className="relative inline-block text-pop-blue">Briwel<span className="wave-underline" aria-hidden="true" /></span> <span aria-hidden="true">👋</span>
					</h1>
					<p className="mt-6 max-w-2xl text-lg font-semibold leading-relaxed sm:text-2xl">
						Développeur Full-Stack. Je construis des apps web &amp; mobile qui marchent.
					</p>
					<p className="mt-3 max-w-xl text-base leading-relaxed sm:text-lg">
						Frontend, backend, bases de données et déploiement : je relie toutes les pièces du produit.
					</p>
					<div className="mt-8 flex flex-wrap gap-3">
						<MagneticLink href="#projets" className="pop-button bg-[#2342FF] text-white">
							Voir mes projets <ArrowDownRight size={19} />
						</MagneticLink>
						<MagneticLink href={profile.cv} download className="pop-button bg-white">
							Télécharger mon CV <ArrowUpRight size={18} />
						</MagneticLink>
					</div>
				</div>

				<div className="relative lg:col-span-5">
					<div className="sticker-instructions relative z-10 rotate-[-3deg]">
						<span className="sticker-arrow" aria-hidden="true">↘</span>
						Attrape, lance, secoue !
					</div>
					<div ref={stageRef} className="physics-stage relative mt-3 h-[250px] touch-none sm:h-[310px] lg:h-[420px]">
						<canvas
							ref={canvasRef}
							className="absolute inset-0 h-full w-full"
							role="img"
							aria-label="Stickers technologiques interactifs. Faites-les glisser."
						/>
					</div>
					<ul className="sr-only" aria-label="Technologies représentées par les stickers">
						{labels.map((label) => <li key={label}>{label}</li>)}
					</ul>
					<div className="relative z-10 mt-2 flex flex-wrap items-center gap-2">
						<button type="button" className="sensor-button" onClick={enableSensors}>
							Activer inclinaison / secousse
						</button>
						<button
							type="button"
							className="sensor-button"
							onClick={() => window.dispatchEvent(new Event("bd:shake-stickers"))}
						>
							Secouer les stickers
						</button>
					</div>
					{sensorStatus && <p className="mt-2 text-sm font-semibold" aria-live="polite">{sensorStatus}</p>}
				</div>
			</div>

			<div className="relative z-10 mx-auto mt-8 flex w-full max-w-[1440px] items-center justify-between border-t-2 border-[#111]/20 pt-4 text-sm font-bold">
				<span>Un portfolio vivant, à explorer du bout des doigts.</span>
				<span className="hidden sm:inline">Fais défiler pour découvrir ↓</span>
			</div>

			{confetti && (
				<div className="confetti-field" aria-hidden="true">
					{Array.from({ length: 18 }, (_, index) => (
						<i
							key={index}
							style={{
								"--i": index,
								"--delay": `${index * 8}ms`,
								"--x": `${(index - 9) * 5}vw`,
								"--y": `-${20 + (index % 5) * 9}vh`,
								"--rotation": `${index * 45}deg`,
							}}
						/>
					))}
				</div>
			)}
		</section>
	);
}

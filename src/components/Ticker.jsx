import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { tickerItems } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

/** Bandeau de mentions techniques, purement décoratif. */
export default function Ticker() {
	const row = [...tickerItems, ...tickerItems];
	const tickerRef = useRef(null);

	useEffect(() => {
		if (!tickerRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const tween = gsap.to(tickerRef.current, {
			xPercent: -50,
			duration: 36,
			repeat: -1,
			ease: "none",
		});
		const trigger = ScrollTrigger.create({
			trigger: tickerRef.current,
			onUpdate: (self) => tween.timeScale(Math.min(2.5, 1 + Math.abs(self.getVelocity()) / 1400)),
			onLeave: () => tween.timeScale(1),
			onLeaveBack: () => tween.timeScale(1),
		});
		return () => {
			trigger.kill();
			tween.kill();
		};
	}, []);

	return (
		<div
			className="ticker overflow-hidden border-y border-line py-3"
			aria-hidden="true"
		>
			<div ref={tickerRef} className="ticker-track">
				{row.map((item, index) => (
					<span
						key={`${item}-${index}`}
						className="flex shrink-0 items-center gap-5 pr-5"
					>
						<span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink-2">
							{item}
						</span>
						<span className="font-mono text-[12px] text-accent">✳</span>
					</span>
				))}
			</div>
		</div>
	);
}

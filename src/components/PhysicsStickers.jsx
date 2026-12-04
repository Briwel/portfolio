import { useEffect, useRef } from "react";
import {
	Body,
	Bodies,
	Composite,
	Engine,
	Events,
	Mouse,
	MouseConstraint,
} from "matter-js";
import { tickerItems } from "../data/content";

const stickerColors = ["#FFFFFF", "#FF5C8A", "#00D18F", "#2342FF", "#FF9F1C"];

function haptic() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

export default function usePhysicsStickers(onSensorStatus) {
	const stageRef = useRef(null);
	const canvasRef = useRef(null);
	const engineRef = useRef(null);
	const bodiesRef = useRef([]);
	const sensorsRef = useRef(null);

	useEffect(() => {
		const stage = stageRef.current;
		const canvas = canvasRef.current;
		const context = canvas?.getContext("2d");
		if (!stage || !canvas || !context) return;

		const engine = Engine.create({ enableSleeping: true });
		engine.gravity.y = 1;
		engineRef.current = engine;
		let raf = 0;
		let lastFrame = 0;
		let isVisible = false;
		let viewportWidth = 0;
		let viewportHeight = 0;
		let ratio = 1;
		let mouseConstraint;

		const roundedRect = (ctx, x, y, width, height, radius) => {
			ctx.beginPath();
			ctx.roundRect(x, y, width, height, radius);
		};

		const draw = () => {
			context.setTransform(ratio, 0, 0, ratio, 0, 0);
			context.clearRect(0, 0, viewportWidth, viewportHeight);
			bodiesRef.current.forEach((body) => {
				if (!body.plugin.sticker) return;
				const { label, width, height, color } = body.plugin.sticker;
				context.save();
				context.translate(body.position.x, body.position.y);
				context.rotate(body.angle);
				context.shadowColor = "#111";
				context.shadowBlur = 0;
				context.shadowOffsetX = 4;
				context.shadowOffsetY = 4;
				context.fillStyle = color;
				context.strokeStyle = "#111";
				context.lineWidth = 3;
				roundedRect(context, -width / 2, -height / 2, width, height, 18);
				context.fill();
				context.stroke();
				context.shadowColor = "transparent";
				context.fillStyle = color === "#2342FF" ? "#fff" : "#111";
				context.font = "700 14px 'DM Sans', sans-serif";
				context.textAlign = "center";
				context.textBaseline = "middle";
				context.fillText(label, 0, 0, width - 18);
				context.restore();
			});
		};

		const rebuild = () => {
			const bounds = stage.getBoundingClientRect();
			viewportWidth = bounds.width;
			viewportHeight = bounds.height;
			ratio = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.round(viewportWidth * ratio);
			canvas.height = Math.round(viewportHeight * ratio);
			Composite.clear(engine.world, false);
			if (mouseConstraint) {
				Events.off(mouseConstraint, "enddrag", haptic);
				Mouse.clearSourceEvents(mouseConstraint.mouse);
			}

			const walls = [
				Bodies.rectangle(viewportWidth / 2, viewportHeight + 40, viewportWidth + 120, 80, { isStatic: true }),
				Bodies.rectangle(-40, viewportHeight / 2, 80, viewportHeight + 160, { isStatic: true }),
				Bodies.rectangle(viewportWidth + 40, viewportHeight / 2, 80, viewportHeight + 160, { isStatic: true }),
			];
			const stickers = tickerItems.map((label, index) => {
				context.font = "700 14px 'DM Sans', sans-serif";
				const width = Math.min(viewportWidth * 0.47, Math.max(100, context.measureText(label).width + 34));
				const height = 44;
				const x = width / 2 + 8 + ((index * 97) % Math.max(1, viewportWidth - width - 16));
				const y = -24 - (index % 4) * 49;
				const body = Bodies.rectangle(x, y, width, height, {
					chamfer: { radius: 18 },
					restitution: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.25 : 0.68,
					friction: 0.04,
					frictionAir: 0.008,
					density: 0.0025,
				});
				body.plugin.sticker = {
					label,
					width,
					height,
					color: stickerColors[index % stickerColors.length],
				};
				return body;
			});
			bodiesRef.current = stickers;
			Composite.add(engine.world, [...walls, ...stickers]);

			const mouse = Mouse.create(canvas);
			mouse.pixelRatio = ratio;
			mouseConstraint = MouseConstraint.create(engine, {
				mouse,
				constraint: {
					stiffness: 0.18,
					damping: 0.12,
					render: { visible: false },
				},
			});
			Composite.add(engine.world, mouseConstraint);
			Events.on(mouseConstraint, "enddrag", haptic);
			draw();
		};

		const animate = (time) => {
			if (!isVisible) return;
			if (lastFrame) Engine.update(engine, Math.min(time - lastFrame, 16.667));
			lastFrame = time;
			draw();
			raf = requestAnimationFrame(animate);
		};

		const pause = () => {
			isVisible = false;
			cancelAnimationFrame(raf);
			lastFrame = 0;
		};
		const resume = () => {
			if (isVisible) return;
			isVisible = true;
			raf = requestAnimationFrame(animate);
		};

		rebuild();
		const resizeObserver = new ResizeObserver(rebuild);
		resizeObserver.observe(stage);
		const intersectionObserver = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) resume();
			else pause();
		}, { threshold: 0.01 });
		intersectionObserver.observe(stage);

		const shake = () => {
			bodiesRef.current.forEach((body) => {
				Body.applyForce(body, body.position, {
					x: (Math.random() - 0.5) * 0.06,
					y: -0.02 - Math.random() * 0.025,
				});
			});
		};
		window.addEventListener("bd:stickers-rain", shake);
		window.addEventListener("bd:shake-stickers", shake);

		return () => {
			pause();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			window.removeEventListener("bd:stickers-rain", shake);
			window.removeEventListener("bd:shake-stickers", shake);
			if (mouseConstraint) Events.off(mouseConstraint, "enddrag", haptic);
			if (mouseConstraint) Mouse.clearSourceEvents(mouseConstraint.mouse);
			if (sensorsRef.current) {
				window.removeEventListener("deviceorientation", sensorsRef.current.orientation);
				window.removeEventListener("devicemotion", sensorsRef.current.motion);
			}
			Composite.clear(engine.world, true);
			Engine.clear(engine);
			engineRef.current = null;
		};
	}, []);

	const enableSensors = async () => {
		const orientation = window.DeviceOrientationEvent;
		const motion = window.DeviceMotionEvent;
		if (!orientation && !motion) {
			onSensorStatus("Le glissement tactile reste actif.");
			return;
		}
		try {
			if (typeof orientation?.requestPermission === "function") {
				const permission = await orientation.requestPermission();
				if (permission !== "granted") throw new Error("Permission capteur refusée");
			}
			if (typeof motion?.requestPermission === "function") {
				const permission = await motion.requestPermission();
				if (permission !== "granted") throw new Error("Permission mouvement refusée");
			}
		} catch {
			onSensorStatus("Capteur désactivé — faites glisser les stickers au doigt.");
			return;
		}
		const orientationHandler = (event) => {
			const engine = engineRef.current;
			if (!engine) return;
			engine.gravity.x = Math.max(-0.75, Math.min(0.75, (event.gamma || 0) / 45));
			engine.gravity.y = Math.max(0.35, Math.min(1.5, 1 + ((event.beta || 0) - 45) / 110));
		};
		let lastShake = 0;
		const motionHandler = (event) => {
			const now = performance.now();
			const acceleration = event.accelerationIncludingGravity;
			if (!acceleration || now - lastShake < 180) return;
			if (Math.hypot(acceleration.x || 0, acceleration.y || 0, acceleration.z || 0) < 16) return;
			lastShake = now;
			window.dispatchEvent(new Event("bd:shake-stickers"));
		};
		if (sensorsRef.current) {
			window.removeEventListener("deviceorientation", sensorsRef.current.orientation);
			window.removeEventListener("devicemotion", sensorsRef.current.motion);
		}
		sensorsRef.current = { orientation: orientationHandler, motion: motionHandler };
		window.addEventListener("deviceorientation", orientationHandler);
		window.addEventListener("devicemotion", motionHandler);
		onSensorStatus("Inclinez ou secouez votre téléphone pour jouer.");
	};

	return {
		stageRef,
		canvasRef,
		enableSensors,
		labels: tickerItems,
	};
}

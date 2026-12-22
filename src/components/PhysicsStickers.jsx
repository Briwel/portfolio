import { useEffect, useRef } from "react";
import {
	Body,
	Bodies,
	Composite,
	Engine,
	Events,
	Mouse,
	MouseConstraint,
	Sleeping,
} from "matter-js";
import { tickerItems } from "../data/content";

const stickerColors = ["#FFFFFF", "#FF5C8A", "#00D18F", "#2342FF", "#FF9F1C"];
const FIXED_DT = 1000 / 60;
const MAX_FRAME_DELTA = 50;
const MAX_SUBSTEPS = 4;
const WALL_THICKNESS = 160;
const MAX_SPEED = 24;
const MAX_ANGULAR_SPEED = 0.28;
const STICKER_HEIGHT = 44;
const BORDER_WIDTH = 3;

function haptic() {
	if ("vibrate" in navigator) navigator.vibrate(10);
}

function clamp(value, min, max) {
	return Math.max(min, Math.min(max, value));
}

function clampBodyVelocity(body) {
	const speed = Math.hypot(body.velocity.x, body.velocity.y);
	if (speed > MAX_SPEED) {
		const scale = MAX_SPEED / speed;
		Body.setVelocity(body, {
			x: body.velocity.x * scale,
			y: body.velocity.y * scale,
		});
	}
	if (Math.abs(body.angularVelocity) > MAX_ANGULAR_SPEED) {
		Body.setAngularVelocity(body, Math.sign(body.angularVelocity) * MAX_ANGULAR_SPEED);
	}
}

function createWalls(width, height) {
	const half = WALL_THICKNESS / 2;
	const options = {
		isStatic: true,
		restitution: 0.25,
		friction: 0.65,
		frictionStatic: 0.85,
		slop: 0.05,
	};
	return [
		// Floor
		Bodies.rectangle(width / 2, height + half, width + WALL_THICKNESS * 2, WALL_THICKNESS, options),
		// Ceiling
		Bodies.rectangle(width / 2, -half, width + WALL_THICKNESS * 2, WALL_THICKNESS, options),
		// Left wall
		Bodies.rectangle(-half, height / 2, WALL_THICKNESS, height + WALL_THICKNESS * 2, options),
		// Right wall
		Bodies.rectangle(width + half, height / 2, WALL_THICKNESS, height + WALL_THICKNESS * 2, options),
	];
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
		if (!stage || !canvas || !context) return undefined;

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const engine = Engine.create({
			enableSleeping: true,
			positionIterations: 10,
			velocityIterations: 8,
			constraintIterations: 3,
		});
		engine.gravity.x = 0;
		engine.gravity.y = 1;
		engine.gravity.scale = 0.0011;
		engineRef.current = engine;

		let raf = 0;
		let lastFrame = 0;
		let accumulator = 0;
		let isVisible = false;
		let viewportWidth = 0;
		let viewportHeight = 0;
		let ratio = 1;
		let walls = [];
		let mouse;
		let mouseConstraint;
		let hasBuilt = false;

		const wakeAll = () => {
			bodiesRef.current.forEach((body) => Sleeping.set(body, false));
		};

		const measureStickerWidth = (label, maxWidth) => {
			context.font = "700 14px 'DM Sans', sans-serif";
			return Math.min(maxWidth, Math.max(92, Math.ceil(context.measureText(label).width) + 34));
		};

		const keepBodiesInBounds = () => {
			const pad = 2;
			bodiesRef.current.forEach((body) => {
				if (body.isStatic) return;
				const { min, max } = body.bounds;
				let dx = 0;
				let dy = 0;
				if (min.x < pad) dx = pad - min.x;
				else if (max.x > viewportWidth - pad) dx = (viewportWidth - pad) - max.x;
				if (min.y < pad) dy = pad - min.y;
				else if (max.y > viewportHeight - pad) dy = (viewportHeight - pad) - max.y;

				if (dx !== 0 || dy !== 0) {
					Body.setPosition(body, {
						x: body.position.x + dx,
						y: body.position.y + dy,
					});
					const nextVx = dx !== 0 ? -body.velocity.x * 0.25 : body.velocity.x;
					const nextVy = dy !== 0 ? -body.velocity.y * 0.25 : body.velocity.y;
					Body.setVelocity(body, { x: nextVx, y: nextVy });
				}
			});
		};

		const draw = () => {
			context.setTransform(ratio, 0, 0, ratio, 0, 0);
			context.clearRect(0, 0, viewportWidth, viewportHeight);
			bodiesRef.current.forEach((body) => {
				const sticker = body.plugin.sticker;
				if (!sticker) return;
				const { label, width, height, color } = sticker;
				const drawWidth = width - BORDER_WIDTH;
				const drawHeight = height - BORDER_WIDTH;
				const radius = Math.min(17, drawHeight / 2);

				context.save();
				context.translate(body.position.x, body.position.y);
				context.rotate(body.angle);

				context.shadowColor = "#111";
				context.shadowBlur = 0;
				context.shadowOffsetX = 4;
				context.shadowOffsetY = 4;
				context.fillStyle = color;
				context.strokeStyle = "#111";
				context.lineWidth = BORDER_WIDTH;
				context.beginPath();
				context.roundRect(-drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight, radius);
				context.fill();
				context.stroke();

				context.shadowColor = "transparent";
				context.fillStyle = color === "#2342FF" ? "#fff" : "#111";
				context.font = "700 14px 'DM Sans', sans-serif";
				context.textAlign = "center";
				context.textBaseline = "middle";
				context.fillText(label, 0, 0.5, drawWidth - 18);
				context.restore();
			});
		};

		const syncCanvasSize = (width, height) => {
			viewportWidth = width;
			viewportHeight = height;
			ratio = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.round(viewportWidth * ratio);
			canvas.height = Math.round(viewportHeight * ratio);
			if (mouse) {
				mouse.pixelRatio = ratio;
			}
		};

		const createStickerBody = (label, index, x, y, width, angle) => {
			const body = Bodies.rectangle(x, y, width, STICKER_HEIGHT, {
				angle,
				chamfer: { radius: Math.min(18, STICKER_HEIGHT / 2 - 2) },
				restitution: reducedMotion ? 0.12 : 0.34,
				friction: 0.52,
				frictionStatic: 0.72,
				frictionAir: 0.012,
				density: 0.002,
				slop: 0.05,
			});
			body.plugin.sticker = {
				label,
				width,
				height: STICKER_HEIGHT,
				color: stickerColors[index % stickerColors.length],
			};
			return body;
		};

		const onStartDrag = (event) => {
			if (event.body) Sleeping.set(event.body, false);
		};

		const onEndDrag = (event) => {
			if (event.body) clampBodyVelocity(event.body);
			haptic();
		};

		const buildInitialWorld = (width, height) => {
			syncCanvasSize(width, height);
			Composite.clear(engine.world, false);

			walls = createWalls(viewportWidth, viewportHeight);

			const horizontalPad = 14;
			const gapX = 12;
			const gapY = 12;
			const maxStickerWidth = Math.max(100, viewportWidth * 0.46);
			const usableWidth = Math.max(120, viewportWidth - horizontalPad * 2);

			// Pack stickers into non-overlapping centered rows inside the top area
			const rows = [];
			let currentRow = [];
			let currentRowWidth = 0;

			tickerItems.forEach((label, index) => {
				const stickerWidth = measureStickerWidth(label, maxStickerWidth);
				const needed = currentRow.length ? stickerWidth + gapX : stickerWidth;
				if (currentRow.length && currentRowWidth + needed > usableWidth) {
					rows.push({ items: currentRow, width: currentRowWidth });
					currentRow = [];
					currentRowWidth = 0;
				}
				currentRow.push({ label, index, width: stickerWidth });
				currentRowWidth += currentRow.length > 1 ? stickerWidth + gapX : stickerWidth;
			});
			if (currentRow.length) {
				rows.push({ items: currentRow, width: currentRowWidth });
			}

			const stickers = [];
			const totalStackHeight = rows.length * STICKER_HEIGHT + Math.max(0, rows.length - 1) * gapY;
			const startTop = clamp(18, 12, Math.max(12, viewportHeight - totalStackHeight - 16));

			rows.forEach((row, rowIndex) => {
				let cursorX = (viewportWidth - row.width) / 2;
				const baseY = Math.min(
					viewportHeight - STICKER_HEIGHT / 2 - 10,
					startTop + rowIndex * (STICKER_HEIGHT + gapY) + STICKER_HEIGHT / 2,
				);

				row.items.forEach(({ label, index, width: stickerWidth }) => {
					const x = cursorX + stickerWidth / 2;
					const angle = ((index % 2 === 0 ? 1 : -1) * (0.025 + (index % 3) * 0.015));
					stickers.push(createStickerBody(label, index, x, baseY, stickerWidth, angle));
					cursorX += stickerWidth + gapX;
				});
			});

			bodiesRef.current = stickers;
			Composite.add(engine.world, [...walls, ...stickers]);

			mouse = Mouse.create(canvas);
			mouse.pixelRatio = ratio;
			// Allow vertical page scrolling even when pointer hovers inside the sticker box
			canvas.removeEventListener("wheel", mouse.mousewheel);

			mouseConstraint = MouseConstraint.create(engine, {
				mouse,
				constraint: {
					stiffness: 0.22,
					damping: 0.15,
					render: { visible: false },
				},
			});
			Composite.add(engine.world, mouseConstraint);

			Events.on(mouseConstraint, "startdrag", onStartDrag);
			Events.on(mouseConstraint, "enddrag", onEndDrag);

			hasBuilt = true;
			draw();
		};

		const handleResize = () => {
			const bounds = stage.getBoundingClientRect();
			const nextWidth = Math.round(bounds.width);
			const nextHeight = Math.round(bounds.height);
			if (nextWidth < 40 || nextHeight < 40) return;

			if (!hasBuilt) {
				buildInitialWorld(nextWidth, nextHeight);
				return;
			}

			// Ignore tiny mobile URL-bar jitter so the physics simulation is never reset on scroll
			if (Math.abs(nextWidth - viewportWidth) < 2 && Math.abs(nextHeight - viewportHeight) < 2) {
				return;
			}

			syncCanvasSize(nextWidth, nextHeight);
			Composite.remove(engine.world, walls);
			walls = createWalls(viewportWidth, viewportHeight);
			Composite.add(engine.world, walls);
			keepBodiesInBounds();
			wakeAll();
			draw();
		};

		const onBeforeUpdate = () => {
			bodiesRef.current.forEach(clampBodyVelocity);
		};

		const onAfterUpdate = () => {
			keepBodiesInBounds();
		};

		Events.on(engine, "beforeUpdate", onBeforeUpdate);
		Events.on(engine, "afterUpdate", onAfterUpdate);

		const stepFrame = (time) => {
			if (!isVisible) return;
			if (!lastFrame) {
				lastFrame = time;
				raf = requestAnimationFrame(stepFrame);
				return;
			}
			const frameDelta = Math.min(time - lastFrame, MAX_FRAME_DELTA);
			lastFrame = time;
			accumulator += frameDelta;

			let substeps = 0;
			while (accumulator >= FIXED_DT && substeps < MAX_SUBSTEPS) {
				Engine.update(engine, FIXED_DT);
				accumulator -= FIXED_DT;
				substeps += 1;
			}
			if (substeps === MAX_SUBSTEPS) accumulator = 0;

			draw();
			raf = requestAnimationFrame(stepFrame);
		};

		const pause = () => {
			isVisible = false;
			cancelAnimationFrame(raf);
			lastFrame = 0;
			accumulator = 0;
		};

		const resume = () => {
			if (isVisible) return;
			isVisible = true;
			raf = requestAnimationFrame(stepFrame);
		};

		const shake = () => {
			wakeAll();
			bodiesRef.current.forEach((body) => {
				const vx = body.velocity.x + (Math.random() - 0.5) * 14;
				const vy = -9 - Math.random() * 6;
				const angularVelocity = clamp(body.angularVelocity + (Math.random() - 0.5) * 0.2, -MAX_ANGULAR_SPEED, MAX_ANGULAR_SPEED);
				Body.setVelocity(body, {
					x: clamp(vx, -MAX_SPEED * 0.7, MAX_SPEED * 0.7),
					y: clamp(vy, -MAX_SPEED * 0.85, MAX_SPEED * 0.85),
				});
				Body.setAngularVelocity(body, angularVelocity);
			});
			haptic();
		};

		handleResize();
		const resizeObserver = new ResizeObserver(handleResize);
		resizeObserver.observe(stage);
		const intersectionObserver = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) resume();
			else pause();
		}, { threshold: 0.01 });
		intersectionObserver.observe(stage);

		window.addEventListener("bd:stickers-rain", shake);
		window.addEventListener("bd:shake-stickers", shake);

		return () => {
			pause();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			window.removeEventListener("bd:stickers-rain", shake);
			window.removeEventListener("bd:shake-stickers", shake);
			Events.off(engine, "beforeUpdate", onBeforeUpdate);
			Events.off(engine, "afterUpdate", onAfterUpdate);
			if (mouseConstraint) {
				Events.off(mouseConstraint, "startdrag", onStartDrag);
				Events.off(mouseConstraint, "enddrag", onEndDrag);
				Mouse.clearSourceEvents(mouseConstraint.mouse);
			}
			if (sensorsRef.current) {
				window.removeEventListener("deviceorientation", sensorsRef.current.orientation);
				window.removeEventListener("devicemotion", sensorsRef.current.motion);
				sensorsRef.current = null;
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
			const gammaRad = ((event.gamma || 0) * Math.PI) / 180;
			const betaOffsetRad = (((event.beta || 45) - 45) * Math.PI) / 180;
			const rawX = Math.sin(gammaRad);
			const rawY = Math.cos(gammaRad) * Math.cos(betaOffsetRad) + Math.sin(betaOffsetRad) * 0.6;
			const magnitude = Math.hypot(rawX, rawY) || 1;
			const nextGx = (rawX / magnitude);
			const nextGy = (rawY / magnitude);

			const delta = Math.hypot(nextGx - engine.gravity.x, nextGy - engine.gravity.y);
			engine.gravity.x = nextGx;
			engine.gravity.y = nextGy;
			if (delta > 0.05) {
				bodiesRef.current.forEach((body) => Sleeping.set(body, false));
			}
		};

		let lastShake = 0;
		const motionHandler = (event) => {
			const now = performance.now();
			if (now - lastShake < 260) return;

			let shakeMagnitude = 0;
			if (event.acceleration && event.acceleration.x !== null) {
				shakeMagnitude = Math.hypot(
					event.acceleration.x || 0,
					event.acceleration.y || 0,
					event.acceleration.z || 0,
				);
				if (shakeMagnitude < 9) return;
			} else if (event.accelerationIncludingGravity) {
				shakeMagnitude = Math.hypot(
					event.accelerationIncludingGravity.x || 0,
					event.accelerationIncludingGravity.y || 0,
					event.accelerationIncludingGravity.z || 0,
				);
				if (Math.abs(shakeMagnitude - 9.81) < 7.5) return;
			} else {
				return;
			}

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

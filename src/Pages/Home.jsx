import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import { profile, projects } from "../data/content";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ProjectDetail from "../components/ProjectDetail";
import GlobalMotion from "../components/GlobalMotion";

export default function Home() {
	const [searchParams, setSearchParams] = useSearchParams();
	const [origin, setOrigin] = useState(null);
	const slug = searchParams.get("projet");
	const activeProject = slug
		? projects.find((item) => item.slug === slug || item.aliases?.includes(slug))
		: null;

	useEffect(() => {
		if (slug && !activeProject) setSearchParams({}, { replace: true });
	}, [slug, activeProject, setSearchParams]);

	const openProject = useCallback((nextSlug, nextOrigin = null) => {
		const project = projects.find(
			(item) => item.slug === nextSlug || item.aliases?.includes(nextSlug),
		);
		setOrigin(nextOrigin);
		setSearchParams({ projet: project?.slug || nextSlug });
	}, [setSearchParams]);

	const closeProject = useCallback(() => {
		setOrigin(null);
		setSearchParams({}, { replace: true });
	}, [setSearchParams]);

	return (
		<>
			<Helmet>
				<title>{profile.name} — {profile.role}</title>
				<meta name="description" content="Briwel Dodaho, développeur Full-Stack à Cotonou. Je construis des applications web et mobiles, du frontend au déploiement." />
				<meta property="og:title" content="Briwel Dodaho — Développeur Full-Stack" />
				<meta property="og:description" content="Des applications web et mobiles pensées du frontend au déploiement." />
			</Helmet>

			<Navigation />
			<GlobalMotion />

			<main id="contenu">
				<Hero />
				<Projects onOpen={openProject} />
				<About />
				<Contact />
			</main>
			<Footer />

			<AnimatePresence mode="sync">
				{activeProject && (
					<ProjectDetail
						key={activeProject.slug}
						project={activeProject}
						origin={origin}
						onClose={closeProject}
						onNext={openProject}
					/>
				)}
			</AnimatePresence>
		</>
	);
}

import { useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import { profile, projects } from "../data/content";
import TitleBlock from "../components/TitleBlock";
import Hero from "../components/Hero";
import Work from "../components/Work";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import ProjectSheet from "../components/ProjectSheet";
import GlobalMotion from "../components/GlobalMotion";

export default function Home() {
	const [searchParams, setSearchParams] = useSearchParams();
	const slug = searchParams.get("projet");
	const activeProject = slug
		? projects.find((item) => item.slug === slug || item.aliases?.includes(slug))
		: null;

	useEffect(() => {
		if (slug && !activeProject) {
			setSearchParams({}, { replace: true });
		}
	}, [slug, activeProject, setSearchParams]);

	const openProject = (nextSlug) => {
		const project = projects.find(
			(item) => item.slug === nextSlug || item.aliases?.includes(nextSlug),
		);
		setSearchParams({ projet: project?.slug || nextSlug });
	};
	const closeProject = () => setSearchParams({}, { replace: true });

	return (
		<>
			<Helmet>
				<title>
					{profile.name} — {profile.role}
				</title>
				<meta
					name="description"
					content="Portfolio de Briwel DODAHO, développeur full-stack. Applications web et mobiles rapides, accessibles et durables."
				/>
				<link rel="canonical" href="https://briweldodaho.com/" />
			</Helmet>

			<TitleBlock />
			<GlobalMotion />

			<main id="contenu">
				<Hero />
				<Work onOpen={openProject} />
				<About />
				<Contact />
			</main>

			<Footer />

			<AnimatePresence>
				{activeProject && (
					<ProjectSheet
						key={activeProject.slug}
						project={activeProject}
						onClose={closeProject}
						onNext={openProject}
					/>
				)}
			</AnimatePresence>
		</>
	);
}

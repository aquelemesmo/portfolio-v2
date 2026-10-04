import {useCallback, useRef, useState} from "react";
import {AnimatePresence, MotionConfig} from "framer-motion";
import {Snowfall} from "react-snowfall";
import Navbar from "./components/Navbar.tsx";
import Header from "./components/Header.tsx";
import Container from "./components/Container.tsx";
import Footer from "./components/Footer.tsx";
import ProjectModal from "./components/Modal.tsx";
import ColorBends from "./interface/ColorBends.tsx";
import {getProjectPages} from "./data/projects.ts";
import type {ProjectType} from "./types/ProjectType.tsx";

const bendColors = ["#004bdc", "#0080ff", "#00b2ff"];

export default function App() {
    const [openProject, setOpenProject] = useState<ProjectType | null>(null);
    const lastFocusRef = useRef<HTMLElement | null>(null);

    const handleOpenProject = useCallback((project: ProjectType) => {
        if (getProjectPages(project).length === 0) return;

        lastFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        setOpenProject(project);
    }, []);

    const handleCloseProject = useCallback(() => setOpenProject(null), []);
    const restoreFocus = useCallback(() => lastFocusRef.current?.focus({preventScroll: true}), []);

  return (
    <MotionConfig reducedMotion="user">
        <div aria-hidden="true" className="blur-y pointer-events-none absolute inset-x-0 top-0 h-[110svh] overflow-hidden opacity-70">
            <ColorBends
                colors={bendColors}
                rotation={0}
                speed={0.2}
                scale={1}
                frequency={1}
                warpStrength={1}
                mouseInfluence={1}
                parallax={0.5}
                noise={0.1}
                transparent
                autoRotate={0}
            />
        </div>
        <Snowfall
            snowflakeCount={50}
            color="#9fd8ff"
            radius={[0.5, 1.8]}
            speed={[0.2, 0.9]}
            wind={[-0.2, 0.5]}
            opacity={[0.25, 0.8]}
            enable3DRotation={false}
            style={{position: "fixed"}}
        />
        <div inert={openProject !== null}>
            <Navbar/>
            <div className="relative z-10 overflow-x-clip">
                <Header onOpenProject={handleOpenProject}/>
                <Container onOpenProject={handleOpenProject}/>
                <Footer/>
            </div>
        </div>
        <AnimatePresence onExitComplete={restoreFocus}>
            {openProject && <ProjectModal key={openProject.title} project={openProject} onClose={handleCloseProject}/>}
        </AnimatePresence>
    </MotionConfig>
  )
}

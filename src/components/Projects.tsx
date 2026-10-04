import {useRef, useState} from "react";
import {AnimatePresence, motion, type Variants} from "framer-motion";
import clsx from "clsx";
import type {ProjectCategory, ProjectType} from "../types/ProjectType.tsx";
import {categoryOrder, projects} from "../data/projects.ts";
import {useLanguage} from "../i18n/LanguageContext.ts";
import type {Dictionary} from "../i18n/translations.ts";
import Eyebrow from "./Eyebrow.tsx";
import ProjectCard from "./ProjectCard.tsx";
import Reveal from "./Reveal.tsx";

type Filter = "All" | ProjectCategory;

type Props = {
    onOpenProject: (project: ProjectType) => void;
}

const filters: {id: Filter; count: number}[] = [
    {id: "All", count: projects.length},
    ...categoryOrder
        .map((category) => ({id: category, count: projects.filter((project) => project.category === category).length}))
        .filter((filter) => filter.count > 0),
];

const serviceByCategory: Record<ProjectCategory, keyof Dictionary["about"]["services"]> = {
    "Minecraft Server": "minecraft",
    "Website (Front-End)": "web",
    "Video Editor": "video",
    "Discord Bot": "discord",
};

const gridVariants: Variants = {
    hidden: {},
    show: {transition: {staggerChildren: 0.06}},
    exit: {opacity: 0, y: 8, transition: {duration: 0.2}},
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function Projects({onOpenProject}: Props) {
    const {t} = useLanguage();
    const [activeFilter, setActiveFilter] = useState<Filter>("All");
    const gridRef = useRef<HTMLDivElement>(null);

    const filteredProjects = activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter);
    const featureFirst = filteredProjects.length % 2 === 1;

    const selectFilter = (filter: Filter) => {
        if (filter === activeFilter) return;

        setActiveFilter(filter);

        if (gridRef.current && gridRef.current.getBoundingClientRect().top < 0) {
            gridRef.current.scrollIntoView({block: "start"});
        }
    }

    return (
        <section id="projects" className="relative mx-auto max-w-6xl px-4 pt-24 pb-16 sm:px-6 md:pt-32">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-72 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-accent/10 blur-[120px]"/>

            <Reveal className="max-w-2xl">
                <Eyebrow>{t.projects.eyebrow}</Eyebrow>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl md:text-6xl">{t.projects.title}</h2>
                <p className="mt-5 text-pretty text-zinc-400 sm:text-lg">{t.projects.subtitle}</p>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
                <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
                    <ul aria-label={t.projects.filterLabel} className="lg:sticky lg:top-28">
                        {filters.map((filter, index) => {
                            const isActive = filter.id === activeFilter;
                            const label = filter.id === "All" ? t.projects.all : t.projects.categories[filter.id];
                            const description = filter.id === "All" ? t.projects.allDescription : t.about.services[serviceByCategory[filter.id]].description;

                            return (
                                <li key={filter.id}>
                                    <button
                                        type="button"
                                        aria-pressed={isActive}
                                        onClick={() => selectFilter(filter.id)}
                                        className="group relative isolate flex w-full items-start gap-5 border-b border-white/5 px-4 py-4 text-left hover:cursor-pointer lg:px-5 lg:py-5"
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="project-category"
                                                transition={{type: "spring", bounce: 0.15, duration: 0.5}}
                                                className="absolute inset-0 -z-10 rounded-2xl bg-linear-to-r from-white/[0.07] to-white/[0.01] ring-1 ring-white/10 ring-inset"
                                            />
                                        )}

                                        <span aria-hidden="true" className={clsx("mt-2 hidden w-6 shrink-0 font-mono text-xs transition-colors duration-300 lg:block", isActive ? "text-accent-soft" : "text-zinc-600")}>
                                            {pad(index + 1)}
                                        </span>

                                        <span className="min-w-0 flex-1">
                                            <span className="flex items-center justify-between gap-3">
                                                <span className={clsx("text-xl font-semibold tracking-tight transition-colors duration-300 lg:text-2xl", isActive ? "text-white" : "text-zinc-400 group-hover:text-zinc-200 lg:text-zinc-500")}>
                                                    {label}
                                                </span>
                                                <span className={clsx("shrink-0 rounded-full px-2 py-0.5 font-mono text-xs transition-colors duration-300", isActive ? "bg-accent/15 text-accent-soft" : "bg-white/5 text-zinc-500")}>
                                                    {filter.count}
                                                </span>
                                            </span>
                                            <span className={clsx("mt-1.5 text-sm leading-relaxed text-pretty transition-colors duration-300", isActive ? "block text-zinc-400" : "hidden text-zinc-600 lg:block")}>
                                                {description}
                                            </span>
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>

                    <div ref={gridRef} className="scroll-mt-28">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeFilter}
                                variants={gridVariants}
                                initial="hidden"
                                whileInView="show"
                                exit="exit"
                                viewport={{once: true, margin: "-80px"}}
                                className="grid gap-4 sm:grid-cols-2"
                            >
                                {filteredProjects.map((project, index) => (
                                    <ProjectCard
                                        key={project.title}
                                        project={project}
                                        onOpen={onOpenProject}
                                        large={featureFirst && index === 0}
                                        showCategory={activeFilter === "All"}
                                    />
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}

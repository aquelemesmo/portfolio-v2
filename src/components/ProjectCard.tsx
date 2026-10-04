import type {MouseEvent} from "react";
import {motion, type Variants} from "framer-motion";
import clsx from "clsx";
import type {ProjectType} from "../types/ProjectType.tsx";
import {getProjectStats} from "../data/projects.ts";
import {useLanguage} from "../i18n/LanguageContext.ts";
import {ArrowRightIcon, ArrowUpRightIcon, GlobeIcon, ImageIcon, PlayIcon} from "./Icons.tsx";

type Props = {
    project: ProjectType;
    onOpen: (project: ProjectType) => void;
    large?: boolean;
    showCategory?: boolean;
}

const variants: Variants = {
    hidden: {opacity: 0, y: 24},
    show: {opacity: 1, y: 0, transition: {duration: 0.5, ease: [0.22, 1, 0.36, 1]}},
};

const spotlight = {
    background: "radial-gradient(520px circle at var(--x, 50%) var(--y, 50%), rgb(0 178 255 / 0.14), transparent 45%)",
};

const trackPointer = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
}

export default function ProjectCard({project, onOpen, large = false, showCategory = false}: Props) {
    const {t, language} = useLanguage();
    const {images, videos, sites} = getProjectStats(project);
    const description = project.description?.[language];

    const stats = [
        {id: "images", count: images, icon: ImageIcon, label: t.projects.stats.images},
        {id: "videos", count: videos, icon: PlayIcon, label: t.projects.stats.videos},
        {id: "sites", count: sites, icon: GlobeIcon, label: t.projects.stats.sites},
    ].filter((stat) => stat.count > 0);

    return (
        <motion.article
            variants={variants}
            onMouseMove={trackPointer}
            className={clsx("group relative isolate flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 transition-colors duration-500 hover:border-white/25", large && "sm:col-span-2")}
        >
            <div className={clsx("relative overflow-hidden border-b border-white/5 bg-neutral-900", large ? "aspect-[16/10] sm:aspect-[2/1]" : "aspect-[16/10]")}>
                {project.image
                    ? <img src={project.image} alt={`${project.title} project preview`} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"/>
                    : <div className="size-full bg-linear-to-br from-accent-deep/40 via-neutral-900 to-neutral-950"/>}

                {showCategory && (
                    <span className="absolute top-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-zinc-100 ring-1 ring-white/10 ring-inset backdrop-blur-md">
                        {t.projects.categories[project.category]}
                    </span>
                )}
            </div>

            <div className={clsx("flex flex-1 items-center justify-between gap-4", large ? "p-5 sm:p-6" : "p-5")}>
                <div className="min-w-0">
                    <h3 className={clsx("truncate font-semibold tracking-tight text-white", large ? "text-xl sm:text-2xl" : "text-lg")}>{project.title}</h3>
                    {description && <p className="mt-1 line-clamp-2 text-sm text-zinc-400">{description}</p>}
                    {stats.length > 0 && (
                        <ul className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-400">
                            {stats.map(({id, count, icon: StatIcon, label}) => (
                                <li key={id} className="inline-flex items-center gap-1.5">
                                    <StatIcon className="size-4 text-accent-soft/80"/>
                                    {label(count)}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {large && (
                    <span aria-hidden="true" className="hidden shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 shadow-lg shadow-black/30 transition-all duration-300 group-hover:gap-3 group-hover:bg-accent-soft sm:inline-flex">
                        {t.projects.view}
                        <ArrowRightIcon className="size-4"/>
                    </span>
                )}
                <span aria-hidden="true" className={clsx("grid size-10 shrink-0 place-items-center rounded-full border border-white/10 text-zinc-400 transition-all duration-300 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-white group-hover:text-neutral-950", large && "sm:hidden")}>
                    <ArrowUpRightIcon className="size-4"/>
                </span>
            </div>

            <div aria-hidden="true" style={spotlight} className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"/>
            <button type="button" onClick={() => onOpen(project)} aria-label={`${t.projects.view}: ${project.title}`} className="absolute inset-0 z-20 rounded-3xl hover:cursor-pointer focus-visible:outline-offset-4"/>
        </motion.article>
    );
}

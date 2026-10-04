import {motion} from "framer-motion";
import type {ProjectType} from "../types/ProjectType.tsx";
import {projects} from "../data/projects.ts";
import {useLanguage} from "../i18n/LanguageContext.ts";
import {ArrowRightIcon} from "./Icons.tsx";

type Props = {
    onOpenProject: (project: ProjectType) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
    initial: {opacity: 0, y: 24},
    animate: {opacity: 1, y: 0},
    transition: {duration: 0.8, delay, ease},
});

const showcase = projects.filter((project) => project.image);

export default function Header({onOpenProject}: Props) {
    const {t} = useLanguage();

    return (
        <section id="top" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden pt-32 pb-12">
            <div className="mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
                <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-1.5 pr-4 pl-1.5 text-xs whitespace-nowrap backdrop-blur-md sm:text-sm">
                    <img src="/png/eu_ai.png" alt="" className="size-7 rounded-full object-cover"/>
                    <span className="font-medium text-white">Lucas Gomes</span>
                    <span aria-hidden="true" className="h-4 w-px bg-white/15 max-[359px]:hidden"/>
                    <span className="text-zinc-300 max-[359px]:hidden">{t.hero.role}</span>
                </motion.div>

                <motion.h1 {...fadeUp(0.2)} className="mt-8 text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-6xl md:text-7xl">
                    {t.hero.titleStart}{" "}
                    <span className="bg-linear-to-r from-accent-deep via-accent to-accent-soft bg-clip-text text-transparent">{t.hero.titleHighlight}</span>
                </motion.h1>

                <motion.p {...fadeUp(0.3)} className="mt-6 max-w-xl text-base text-pretty text-zinc-300 sm:text-lg">
                    {t.hero.subtitle}
                </motion.p>

                <motion.div {...fadeUp(0.4)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
                    <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 shadow-lg shadow-accent/20 transition-colors duration-300 hover:bg-accent-soft">
                        {t.hero.primaryCta}
                        <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"/>
                    </a>
                    <a href="#about" className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-colors duration-300 hover:bg-white/10">
                        {t.hero.secondaryCta}
                    </a>
                </motion.div>
            </div>

            <motion.div
                initial={{opacity: 0, y: 40}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 1, delay: 0.6, ease}}
                className="marquee-mask group mt-16 w-full overflow-hidden sm:mt-20"
            >
                <div className="flex w-max animate-marquee gap-4 pr-4 group-hover:[animation-play-state:paused]">
                    {[...showcase, ...showcase].map((project, index) => {
                        const isClone = index >= showcase.length;

                        return (
                            <button
                                key={`${project.title}-${index}`}
                                type="button"
                                onClick={() => onOpenProject(project)}
                                tabIndex={isClone ? -1 : undefined}
                                aria-hidden={isClone || undefined}
                                aria-label={`${t.projects.view}: ${project.title}`}
                                className="group/item relative aspect-[16/10] w-60 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 hover:cursor-pointer sm:w-72"
                            >
                                <img src={project.image} alt="" className="size-full object-cover transition-transform duration-500 group-hover/item:scale-105"/>
                                <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pt-8 pb-3 text-left text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover/item:opacity-100">
                                    {project.title}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
}

import type {Badge} from "../types/BadgeType.tsx";
import {useLanguage} from "../i18n/LanguageContext.ts";
import Eyebrow from "./Eyebrow.tsx";
import Reveal from "./Reveal.tsx";
import {BotIcon, CodeIcon, CubeIcon, FilmIcon} from "./Icons.tsx";

const iconUrl = (slug: string) => `https://cdn.simpleicons.org/${slug}/61DAFB`;

const badges: Badge[] = [
    {name: "HTML", icon: iconUrl("html5")},
    {name: "CSS", icon: iconUrl("css")},
    {name: "React", icon: iconUrl("react")},
    {name: "Next.js", icon: iconUrl("nextdotjs")},
    {name: "TypeScript", icon: iconUrl("typescript")},
    {name: "Tailwind CSS", icon: iconUrl("tailwindcss")},
    {name: "Vite", icon: iconUrl("vite")},
    {name: "MySQL", icon: iconUrl("mysql")},
]

const services = [
    {id: "web", icon: CodeIcon},
    {id: "minecraft", icon: CubeIcon},
    {id: "video", icon: FilmIcon},
    {id: "discord", icon: BotIcon},
] as const;

export default function About() {
    const {t} = useLanguage();

    return (
        <section id="about" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
            <div aria-hidden="true" className="absolute inset-x-4 top-0 h-px bg-linear-to-r from-transparent via-white/10 to-transparent sm:inset-x-6"/>

            <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                <Reveal className="relative isolate mx-auto w-full max-w-sm lg:max-w-none">
                    <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[3rem] bg-linear-to-br from-accent-deep/25 via-accent/10 to-transparent blur-3xl"/>
                    <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-2">
                        <div className="relative overflow-hidden rounded-[1.5rem]">
                            <img src="/png/eu_ai.png" alt="Lucas Gomes" loading="lazy" className="aspect-square w-full object-cover"/>
                            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-neutral-950/60 px-4 py-3 backdrop-blur-md">
                                <p className="font-medium text-white">Lucas Gomes</p>
                                <p className="text-sm text-zinc-400">{t.hero.role}</p>
                            </div>
                        </div>
                    </div>
                </Reveal>

                <div>
                    <Reveal>
                        <Eyebrow>{t.about.eyebrow}</Eyebrow>
                        <h2 className="mt-5 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl">{t.about.title}</h2>
                    </Reveal>

                    <Reveal delay={0.1} className="mt-6 space-y-4 text-pretty text-zinc-400 sm:text-lg">
                        {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </Reveal>

                    <Reveal delay={0.2} className="mt-10">
                        <p className="text-sm font-medium text-zinc-300">{t.about.stackTitle}</p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {badges.map((badge) => (
                                <li key={badge.name} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-zinc-200 transition-colors duration-300 hover:border-accent-soft/40 hover:bg-accent-soft/5">
                                    <img src={badge.icon} alt="" width={16} height={16} loading="lazy" className="size-4"/>
                                    {badge.name}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </div>

            <Reveal className="mt-24">
                <Eyebrow>{t.about.servicesTitle}</Eyebrow>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {services.map(({id, icon: ServiceIcon}) => (
                        <div key={id} className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.05]">
                            <span className="grid size-11 place-items-center rounded-2xl bg-accent/10 text-accent-soft ring-1 ring-accent/20 transition-transform duration-500 ring-inset group-hover:-translate-y-0.5">
                                <ServiceIcon className="size-5"/>
                            </span>
                            <h3 className="mt-5 font-semibold text-white">{t.about.services[id].title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.about.services[id].description}</p>
                        </div>
                    ))}
                </div>
            </Reveal>
        </section>
    );
}

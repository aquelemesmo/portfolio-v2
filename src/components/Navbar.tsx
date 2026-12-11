import {useEffect, useState} from "react";
import {motion} from "framer-motion";
import clsx from "clsx";
import {useLanguage} from "../i18n/LanguageContext.ts";
import type {Language} from "../i18n/translations.ts";

const languages: Language[] = ["en", "pt"];

export default function Navbar() {
    const {t, language, setLanguage} = useLanguage();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 16);

        handleScroll();
        window.addEventListener("scroll", handleScroll, {passive: true});

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const links = [
        {href: "#projects", label: t.nav.projects},
        {href: "#about", label: t.nav.about},
        {href: "#contact", label: t.nav.contact},
    ];

    return (
        <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-4">
            <motion.nav
                initial={{opacity: 0, y: -16}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
                className={clsx(
                    "pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border p-2 transition-[background-color,border-color,box-shadow] duration-500",
                    scrolled ? "border-white/10 bg-neutral-950/70 shadow-xl shadow-black/30 backdrop-blur-xl" : "border-transparent",
                )}
            >
                <a href="#top" className="flex items-center gap-2.5 rounded-full pr-2">
                    <span className="grid size-9 place-items-center rounded-full bg-linear-to-br from-accent-deep to-accent-soft font-mono text-xs font-bold text-neutral-950">LG</span>
                    <span className="hidden font-medium tracking-tight text-white sm:inline">Lucas Gomes</span>
                </a>

                <div className="flex items-center gap-1 sm:gap-2">
                    {links.map((link) => (
                        <a key={link.href} href={link.href} className="rounded-full px-2.5 py-2 text-sm text-zinc-400 transition-colors hover:text-white sm:px-3">
                            {link.label}
                        </a>
                    ))}

                    <div role="group" aria-label={t.nav.language} className="ml-1 flex items-center rounded-full border border-white/10 bg-white/5 p-1">
                        {languages.map((lang) => {
                            const isActive = language === lang;

                            return (
                                <button key={lang} type="button" onClick={() => setLanguage(lang)} aria-pressed={isActive} className="relative rounded-full px-2.5 py-1 font-mono text-xs font-medium uppercase hover:cursor-pointer">
                                    {isActive && <motion.span layoutId="language-pill" className="absolute inset-0 rounded-full bg-white" transition={{type: "spring", bounce: 0.2, duration: 0.5}}/>}
                                    <span className={clsx("relative transition-colors", isActive ? "text-neutral-950" : "text-zinc-400 hover:text-white")}>{lang}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </motion.nav>
        </header>
    );
}

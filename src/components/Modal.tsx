import {type MouseEvent, useCallback, useEffect, useMemo, useRef, useState} from "react";
import {AnimatePresence, motion, type Variants} from "framer-motion";
import clsx from "clsx";
import type {ProjectType} from "../types/ProjectType.tsx";
import {getProjectPages, isVideoFile} from "../data/projects.ts";
import {useLanguage} from "../i18n/LanguageContext.ts";
import {ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, CloseIcon} from "./Icons.tsx";

type ModalProps = {
    project: ProjectType;
    onClose: () => void;
}

const isVerticalVideo = (src: string) => {
    return isVideoFile(src) && src.includes("/vertical/");
}

const getUrl = (src: string) => {
    try {
        return new URL(src);
    } catch {
        return null;
    }
}

const getYouTubeVideoId = (url: URL) => {
    const pathParts = url.pathname.split("/").filter(Boolean);

    if (pathParts[0] === "shorts" && pathParts[1]) {
        return pathParts[1];
    }

    if (url.hostname === "youtu.be") {
        return pathParts[0] || null;
    }

    return url.searchParams.get("v");
}

const getTikTokVideoId = (url: URL) => {
    const pathParts = url.pathname.split("/").filter(Boolean);
    const videoIndex = pathParts.indexOf("video");

    return videoIndex >= 0 ? pathParts[videoIndex + 1] : null;
}

const isVerticalLink = (src: string) => {
    const url = getUrl(src);

    if (!url) return false;

    const pathParts = url.pathname.split("/").filter(Boolean);
    const isInstagram = url.hostname.includes("instagram.com");
    const isTikTok = url.hostname.includes("tiktok.com");
    const isYouTubeShort = url.hostname.includes("youtube.com") && pathParts[0] === "shorts";

    return (isInstagram && ["p", "reel", "tv"].includes(pathParts[0])) || isTikTok || isYouTubeShort;
}

const getEmbedUrl = (src: string) => {
    const url = getUrl(src);

    if (!url) return null;

    const pathParts = url.pathname.split("/").filter(Boolean);
    const isYouTube = url.hostname.includes("youtube.com") || url.hostname === "youtu.be";
    const isInstagram = url.hostname.includes("instagram.com");
    const isTikTok = url.hostname.includes("tiktok.com");

    if (isYouTube) {
        const videoId = getYouTubeVideoId(url);
        return videoId ? `https://www.youtube.com/embed/${videoId}` : src;
    }

    if (isTikTok) {
        const videoId = getTikTokVideoId(url);
        return videoId ? `https://www.tiktok.com/embed/v2/${videoId}` : null;
    }

    if (isInstagram) {
        const [contentType, contentId] = pathParts;
        const canEmbedInstagramContent = ["p", "reel", "tv"].includes(contentType);

        return canEmbedInstagramContent && contentId
            ? `https://www.instagram.com/${contentType}/${contentId}/embed/`
            : null;
    }

    return src;
}

const slideVariants: Variants = {
    enter: (direction: number) => ({opacity: 0, x: direction * 80, scale: 0.97}),
    center: {opacity: 1, x: 0, scale: 1},
    exit: (direction: number) => ({opacity: 0, x: direction * -80, scale: 0.97}),
};

const controlClass = "grid place-items-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md transition-all duration-300 hover:cursor-pointer hover:bg-white/15";

export default function ProjectModal({project, onClose}: ModalProps) {
    const {t} = useLanguage();
    const pages = useMemo(() => getProjectPages(project), [project]);
    const [[current, direction], setPage] = useState<[number, number]>([0, 1]);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const currentPage = pages[current] || pages[0];
    const hasMultiplePages = pages.length > 1;

    const paginate = useCallback((step: number) => {
        if (pages.length === 0) return;

        setPage(([index]) => [(index + step + pages.length) % pages.length, step]);
    }, [pages.length]);

    const goTo = (index: number) => {
        setPage(([previous]) => [index, index >= previous ? 1 : -1]);
    }

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") paginate(1);
            else if (e.key === "ArrowLeft") paginate(-1);
            else if (e.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKey);

        return () => {
            window.removeEventListener("keydown", handleKey);
        }
    }, [onClose, paginate]);

    useEffect(() => {
        const {overflow} = document.body.style;

        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus({preventScroll: true});

        return () => {
            document.body.style.overflow = overflow;
        }
    }, []);

    if (!currentPage) return null;

    const currentEmbedUrl = currentPage.type === "link" ? getEmbedUrl(currentPage.src) : null;
    const isVerticalPage = currentPage.type === "media"
        ? isVerticalVideo(currentPage.src)
        : isVerticalLink(currentPage.src);

    const closeOnBackdrop = (e: MouseEvent) => {
        if (e.target === e.currentTarget) onClose();
    }

    return (
        <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={closeOnBackdrop}
            className="fixed inset-0 z-50 flex flex-col bg-neutral-950/90 backdrop-blur-md"
        >
            <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8 sm:py-5">
                <div className="min-w-0">
                    <p className="font-mono text-[11px] tracking-[0.2em] text-accent-soft uppercase">{t.projects.categories[project.category]}</p>
                    <h2 className="truncate text-lg font-semibold text-white sm:text-xl">{project.title}</h2>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    {currentPage.type === "link" && (
                        <a href={currentPage.src} target="_blank" rel="noreferrer" aria-label={t.modal.openOriginal} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 text-sm text-zinc-200 transition-colors duration-300 hover:bg-white/15 sm:px-4">
                            <span className="hidden sm:inline">{t.modal.openOriginal}</span>
                            <ArrowUpRightIcon className="size-4"/>
                        </a>
                    )}
                    <button ref={closeButtonRef} type="button" aria-label={t.modal.close} onClick={onClose} className={clsx(controlClass, "size-10 hover:rotate-90")}>
                        <CloseIcon className="size-5"/>
                    </button>
                </div>
            </div>

            <div onClick={closeOnBackdrop} className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24">
                {hasMultiplePages && (
                    <button type="button" aria-label={t.modal.previous} onClick={() => paginate(-1)} className={clsx(controlClass, "absolute left-6 top-1/2 z-10 hidden size-12 -translate-y-1/2 md:grid")}>
                        <ChevronLeftIcon className="size-6"/>
                    </button>
                )}

                <div className={clsx("relative overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/60", isVerticalPage ? "modal-frame-portrait" : "modal-frame-landscape")}>
                    <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
                        <span className="size-8 animate-spin rounded-full border-2 border-white/15 border-t-accent-soft"/>
                    </div>

                    <AnimatePresence mode="wait" custom={direction} initial={false}>
                        <motion.div
                            key={current}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
                            className="absolute inset-0"
                        >
                            {currentPage.type === "link" ? (
                                currentEmbedUrl ? (
                                    <iframe
                                        src={currentEmbedUrl}
                                        title={currentPage.label}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                        className="size-full border-0"
                                    />
                                ) : (
                                    <div className="flex size-full flex-col items-center justify-center gap-4 bg-neutral-950 px-6 text-center">
                                        <p className="text-lg font-medium text-white">{currentPage.label}</p>
                                        <a href={currentPage.src} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition-colors duration-300 hover:bg-accent-soft">
                                            {t.modal.openOriginal}
                                            <ArrowUpRightIcon className="size-4"/>
                                        </a>
                                    </div>
                                )
                            ) : isVideoFile(currentPage.src) ? (
                                <video src={currentPage.src} autoPlay loop muted controls playsInline className="size-full object-contain"/>
                            ) : (
                                <img src={currentPage.src} alt={currentPage.alt} className="size-full object-contain"/>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {hasMultiplePages && (
                    <button type="button" aria-label={t.modal.next} onClick={() => paginate(1)} className={clsx(controlClass, "absolute right-6 top-1/2 z-10 hidden size-12 -translate-y-1/2 md:grid")}>
                        <ChevronRightIcon className="size-6"/>
                    </button>
                )}
            </div>

            <div onClick={closeOnBackdrop} className="flex min-h-20 items-center justify-center gap-3 px-4 py-5">
                {hasMultiplePages && (
                    <>
                        <button type="button" aria-label={t.modal.previous} onClick={() => paginate(-1)} className={clsx(controlClass, "size-10 md:hidden")}>
                            <ChevronLeftIcon className="size-5"/>
                        </button>

                        <div className="flex max-w-[60vw] flex-wrap items-center justify-center">
                            {pages.map((page, index) => (
                                <button key={`${page.src}-${index}`} type="button" aria-label={t.modal.goTo(index + 1)} aria-current={index === current || undefined} onClick={() => goTo(index)} className="group p-1.5 hover:cursor-pointer">
                                    <span className={clsx("block h-1.5 rounded-full transition-all duration-300", index === current ? "w-6 bg-white" : "w-1.5 bg-white/25 group-hover:bg-white/60")}/>
                                </button>
                            ))}
                        </div>

                        <span className="min-w-14 text-center font-mono text-xs text-zinc-400">
                            {String(current + 1).padStart(2, "0")} / {String(pages.length).padStart(2, "0")}
                        </span>

                        <button type="button" aria-label={t.modal.next} onClick={() => paginate(1)} className={clsx(controlClass, "size-10 md:hidden")}>
                            <ChevronRightIcon className="size-5"/>
                        </button>
                    </>
                )}
            </div>
        </motion.div>
    )
}

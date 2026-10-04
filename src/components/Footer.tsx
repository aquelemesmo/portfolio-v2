import {useLanguage} from "../i18n/LanguageContext.ts";
import {ArrowUpIcon} from "./Icons.tsx";

export default function Footer() {
    const {t} = useLanguage();

    return (
        <>
            <footer className="border-t border-white/5">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 text-sm text-zinc-500 sm:flex-row">
                    <p>{t.footer.madeBy} © {new Date().getFullYear()}</p>
                    <a href="#top" className="group inline-flex items-center gap-2 transition-colors duration-300 hover:text-white">
                        {t.footer.backToTop}
                        <ArrowUpIcon className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"/>
                    </a>
                </div>
            </footer>
        </>
    )
}

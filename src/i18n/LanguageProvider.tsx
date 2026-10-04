import {type ReactNode, useEffect, useMemo, useState} from "react";
import {LanguageContext} from "./LanguageContext.ts";
import {type Language, translations} from "./translations.ts";

const STORAGE_KEY = "language";

const getInitialLanguage = (): Language => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "pt") return stored;

    return navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export default function LanguageProvider({children}: {children: ReactNode}) {
    const [language, setLanguage] = useState<Language>(getInitialLanguage);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, language);
        document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
        document.title = translations[language].meta.title;
    }, [language]);

    const value = useMemo(() => ({language, setLanguage, t: translations[language]}), [language]);

    return <LanguageContext value={value}>{children}</LanguageContext>;
}

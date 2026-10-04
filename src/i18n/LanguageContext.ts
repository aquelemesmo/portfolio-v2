import {createContext, useContext} from "react";
import {type Dictionary, type Language, translations} from "./translations.ts";

type LanguageContextValue = {
    language: Language;
    setLanguage: (language: Language) => void;
    t: Dictionary;
};

export const LanguageContext = createContext<LanguageContextValue>({
    language: "en",
    setLanguage: () => {},
    t: translations.en,
});

export const useLanguage = () => useContext(LanguageContext);

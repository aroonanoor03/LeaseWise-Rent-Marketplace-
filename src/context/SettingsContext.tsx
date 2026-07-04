import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface SettingsContextType {
    language: string;
    setLanguage: (lang: string) => void;
    country: string;
    setCountry: (country: string) => void;
    currency: string;
    setCurrency: (currency: string) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error("useSettings must be used within a SettingsProvider");
    }
    return context;
};

interface SettingsProviderProps {
    children: ReactNode;
}

export const SettingsProvider = ({ children }: SettingsProviderProps) => {
    // Initialize state from localStorage or defaults
    const [language, setLanguageState] = useState(() => localStorage.getItem("app_language") || "English");
    const [country, setCountryState] = useState(() => localStorage.getItem("app_country") || "Pakistan");
    const [currency, setCurrencyState] = useState(() => localStorage.getItem("app_currency") || "PKR");

    // Update localStorage when state changes
    const setLanguage = (lang: string) => {
        setLanguageState(lang);
        localStorage.setItem("app_language", lang);
    };

    const setCountry = (cntry: string) => {
        setCountryState(cntry);
        localStorage.setItem("app_country", cntry);
    };

    const setCurrency = (curr: string) => {
        setCurrencyState(curr);
        localStorage.setItem("app_currency", curr);
    };

    return (
        <SettingsContext.Provider
            value={{
                language,
                setLanguage,
                country,
                setCountry,
                currency,
                setCurrency,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
};

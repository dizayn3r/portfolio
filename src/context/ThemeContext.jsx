import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

// Dark unless the visitor has chosen light. index.html reads the same key before the first paint.
export function ThemeProvider({ children }) {
    const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem("sk-theme") !== "light");

    useEffect(() => {
        document.documentElement.classList.toggle("dark", isDarkMode);
    }, [isDarkMode]);

    const toggleTheme = () => {
        localStorage.setItem("sk-theme", isDarkMode ? "light" : "dark");
        setIsDarkMode(!isDarkMode);
    };

    return <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
    return useContext(ThemeContext);
}

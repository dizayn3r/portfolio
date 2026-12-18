import { useEffect, useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { sections } from "../data/profile";

const icon = "grid size-11 place-items-center text-mute transition-colors hover:text-signal";

export default function Navbar({ onSearch }) {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("");
    const { isDarkMode, toggleTheme } = useTheme();

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
            { rootMargin: "-40% 0px -55% 0px" }
        );
        ["top", ...sections.map((s) => s.id)].forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
            <div className="wrap flex h-16 items-center justify-between gap-4">
                <a href="#top" className="flex items-center gap-2.5 py-2 font-mono text-sm font-medium" aria-label="Shashi Kant, home">
                    <span aria-hidden="true" className="size-2.5 rotate-45 bg-signal" />Shashi Kant
                </a>
                <nav aria-label="Main" className="hidden xl:block">
                    <ul className="flex">
                        {sections.map((s) => (
                            <li key={s.id}>
                                <a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined} className={`relative block px-3.5 py-2 text-sm transition-colors ${active === s.id ? "text-signal" : "text-mute hover:text-ink"}`}>{s.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div className="-mr-3 flex items-center">
                    <button onClick={onSearch} aria-label="Search this site" aria-keyshortcuts="Meta+K Control+K" className={`${icon} sm:flex sm:w-auto sm:items-center sm:gap-2 sm:px-3`}>
                        <Search size={17} aria-hidden="true" /><kbd className="font-mono text-xs max-sm:hidden">⌘K</kbd>
                    </button>
                    <button onClick={toggleTheme} aria-label={isDarkMode ? "Use light theme" : "Use dark theme"} className={icon}>{isDarkMode ? <Sun size={17} /> : <Moon size={17} />}</button>
                    <button onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu" className={`${icon} xl:hidden`}>{open ? <X size={20} /> : <Menu size={20} />}</button>
                </div>
            </div>
            {open && (
                <nav id="menu" aria-label="Main" className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg xl:hidden">
                    <ul className="wrap py-4">
                        {sections.map((s) => <li key={s.id} className="border-b border-line"><a href={`#${s.id}`} onClick={() => setOpen(false)} className="block py-4 text-2xl font-semibold tracking-tight hover:text-signal">{s.label}</a></li>)}
                    </ul>
                </nav>
            )}
        </header>
    );
}

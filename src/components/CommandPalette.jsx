import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { profile, sections } from "../data/profile";
import { caseStudies } from "../data/projects";
import { posts } from "../posts";

const items = [
    ...caseStudies.map((c) => ({ label: c.name, hint: "Case study", href: `#/work/${c.slug}`, words: c.stack.join(" ") })),
    ...sections.map((s) => ({ label: s.label, hint: "Section", href: `#${s.id}`, words: "" })),
    { label: "Download resume", hint: "Action", href: profile.resume, words: "cv pdf", download: true },
    { label: "LinkedIn", hint: "Link", href: profile.linkedin, words: "connect", external: true },
    { label: "GitHub", hint: "Link", href: profile.github, words: "code", external: true },
    ...posts.map((p) => ({ label: p.title, hint: "Post", href: `#/blog/${p.slug}`, words: [...p.tags, ...(p.skills ?? [])].join(" ") })),
];

// Search across the whole site, opened with ⌘K, Ctrl+K or the search button.
export default function CommandPalette({ open, onClose }) {
    const dialog = useRef(null);
    const [query, setQuery] = useState("");
    const [cursor, setCursor] = useState(0);

    useEffect(() => {
        if (open && !dialog.current.open) { setQuery(""); setCursor(0); dialog.current.showModal(); }
        if (!open && dialog.current.open) dialog.current.close();
    }, [open]);

    const results = useMemo(() => {
        const words = query.toLowerCase().split(/\s+/).filter(Boolean);
        return items.filter((i) => words.every((w) => `${i.label} ${i.hint} ${i.words}`.toLowerCase().includes(w))).slice(0, words.length ? 12 : 11);
    }, [query]);

    useEffect(() => { document.getElementById(`cmd-${cursor}`)?.scrollIntoView({ block: "nearest" }); }, [cursor]);

    const onKey = (e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            if (results.length) setCursor((c) => (c + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
        }
        if (e.key === "Enter") { e.preventDefault(); document.getElementById(`cmd-${cursor}`)?.click(); }
    };

    return (
        <dialog
            ref={dialog} onClose={onClose} onClick={(e) => { if (e.target === dialog.current) onClose(); }} aria-label="Search this site"
            className="mx-auto mt-[12vh] w-[min(40rem,calc(100vw-2rem))] border border-line bg-panel p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
        >
            <div className="flex items-center gap-3 border-b border-line px-5">
                <Search size={17} aria-hidden="true" className="text-faint" />
                <input
                    role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant={results.length ? `cmd-${cursor}` : undefined} aria-label="Search work, posts and sections"
                    value={query} onChange={(e) => { setQuery(e.target.value); setCursor(0); }} onKeyDown={onKey} placeholder="Search work, posts and sections"
                    className="h-14 min-w-0 flex-1 bg-transparent placeholder:text-faint focus:outline-none"
                />
                <kbd className="label max-sm:hidden">Esc</kbd>
            </div>
            <ul id="cmd-list" role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto p-2">
                {results.map((r, i) => (
                    <li key={r.href + r.label} role="option" aria-selected={cursor === i}>
                        <a
                            id={`cmd-${i}`} href={r.href} tabIndex={-1} onClick={onClose} onPointerMove={() => setCursor(i)}
                            {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...(r.download ? { download: true } : {})}
                            className={`flex items-center justify-between gap-4 px-3 py-3 text-sm ${cursor === i ? "bg-raised text-ink" : "text-mute"}`}
                        >
                            <span className="truncate">{r.label}</span><span className={`label shrink-0 ${cursor === i ? "text-signal" : ""}`}>{r.hint}</span>
                        </a>
                    </li>
                ))}
                {!results.length && <li className="px-3 py-8 text-center text-sm text-mute">Nothing matches “{query}”. Try a technology, such as Flutter or AWS.</li>}
            </ul>
        </dialog>
    );
}

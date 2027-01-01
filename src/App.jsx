import { Suspense, lazy, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Work from "./components/Work";
import Architecture from "./components/Architecture";
import Leadership from "./components/Leadership";
import Stack from "./components/Stack";
import Journey from "./components/Journey";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { getPost } from "./posts";
import { getCaseStudy } from "./data/projects";
import { sectionAliases } from "./data/profile";

const BlogPost = lazy(() => import("./components/BlogPost"));
const CaseStudy = lazy(() => import("./components/CaseStudy"));

// Posts live at #/blog/<slug> and case studies at #/work/<slug>. Any other hash is a section on the home page.
const readRoute = () => {
    const [, kind, slug] = window.location.hash.match(/^#\/(blog|work)\/([\w-]+)/) ?? [];
    if (kind === "blog" && getPost(slug)) return { key: slug, post: getPost(slug) };
    if (kind === "work" && getCaseStudy(slug)) return { key: slug, study: getCaseStudy(slug) };
    return { key: "home" };
};

const sectionFromHash = () => {
    const id = window.location.hash.slice(1);
    return sectionAliases[id] ?? id;
};

export default function App() {
    const [route, setRoute] = useState(readRoute);
    const [searching, setSearching] = useState(false);

    useEffect(() => {
        const onHash = () => {
            const next = readRoute();
            // Moving between sections of the same page isn't a page change.
            const update = () => setRoute((old) => (old.key === next.key ? old : next));
            const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (document.startViewTransition && !calm && window.location.hash.startsWith("#/")) {
                // Resizing the window cancels a running transition. The page still changes, so that isn't an error.
                const transition = document.startViewTransition(() => flushSync(update));
                transition.ready.catch(() => {});
            } else update();
            if (next.key === "home") {
                const id = window.location.hash.slice(1);
                if (sectionAliases[id]) document.getElementById(sectionAliases[id])?.scrollIntoView();
            }
        };
        const onKey = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearching((s) => !s); }
        };
        window.addEventListener("hashchange", onHash);
        document.addEventListener("keydown", onKey);
        return () => { window.removeEventListener("hashchange", onHash); document.removeEventListener("keydown", onKey); };
    }, []);

    // Arriving at a section from another page or a direct link: jump there, and again once images have settled.
    useEffect(() => {
        if (route.key !== "home") return;
        const id = sectionFromHash();
        if (!id || id.startsWith("/")) return;
        const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
        const raf = requestAnimationFrame(jump);
        const t = setTimeout(jump, 400);
        return () => { cancelAnimationFrame(raf); clearTimeout(t); };
    }, [route]);

    const skip = (e) => {
        e.preventDefault();
        const main = document.getElementById("main");
        main?.focus();
        main?.scrollIntoView();
    };

    return (
        <MotionConfig reducedMotion="user">
            <a href="#main" onClick={skip} className="btn btn-primary fixed left-4 top-3 z-[60] -translate-y-20 focus:translate-y-0">Skip to content</a>
            <Navbar key={route.key === "home" ? "home" : "page"} onSearch={() => setSearching(true)} />
            <CommandPalette open={searching} onClose={() => setSearching(false)} />
            {route.key === "home" ? (
                <main id="main" tabIndex={-1} className="outline-none">
                    <Hero />
                    <Impact />
                    <Work />
                    <Architecture />
                    <Leadership />
                    <Stack />
                    <Journey />
                    <Blog />
                    <Contact />
                </main>
            ) : (
                <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
                    {route.post ? <BlogPost post={route.post} /> : <CaseStudy key={route.key} study={route.study} />}
                </Suspense>
            )}
            <Footer />
        </MotionConfig>
    );
}

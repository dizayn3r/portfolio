import { useEffect, useState } from "react";
import Navbar        from "./components/Navbar";
import Hero          from "./components/Hero";
import About         from "./components/About";
import Skills        from "./components/Skills";
import Projects      from "./components/Projects";
import Blog          from "./components/Blog";
import BlogPost      from "./components/BlogPost";
import Experience    from "./components/Experience";
import Education     from "./components/Education";
import Contact       from "./components/Contact";
import Footer        from "./components/Footer";
import ThemeToggle   from "./components/ThemeToggle";
import { getPost }   from "./posts";

// Posts live at #/blog/<slug>; any other hash is a section on the home page.
const postFromHash = () => {
    const m = window.location.hash.match(/^#\/blog\/([\w-]+)/);
    return m ? getPost(m[1]) ?? null : null;
};

export default function App() {
    const [post, setPost] = useState(postFromHash);

    useEffect(() => {
        const onHash = () => setPost(postFromHash());
        window.addEventListener("hashchange", onHash);
        return () => window.removeEventListener("hashchange", onHash);
    }, []);

    // Coming back from a post to a section link (e.g. #blog): scroll once it has rendered.
    useEffect(() => {
        if (post) return;
        const id = window.location.hash.slice(1);
        if (!id) return;
        // Jump instantly, and again once images/animations have settled the layout.
        const jump = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
        const raf = requestAnimationFrame(jump);
        const t = setTimeout(jump, 400);
        return () => { cancelAnimationFrame(raf); clearTimeout(t); };
    }, [post]);

    return (
        <div className="bg-white dark:bg-[#0f0f17] text-gray-900 dark:text-white min-h-screen antialiased transition-colors duration-300">
            <Navbar key={post ? "post" : "home"} />
            {post ? (
                <BlogPost post={post} />
            ) : (
                <>
                    <Hero />
                    <About />
                    <Skills />
                    <Projects />
                    <Blog />
                    <Experience />
                    <Education />
                    <Contact />
                </>
            )}
            <Footer />
            <ThemeToggle />
        </div>
    );
}

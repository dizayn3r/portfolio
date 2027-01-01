import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Section, SectionTitle } from "./ui";
import SystemDiagram from "./SystemDiagram";
import { systems } from "../data/architecture";
import { getPost } from "../posts";

const shortTitle = (post) => post.title.replace(/^.*?Part \d+:\s*/, "").split(/[:(]/)[0].trim();

export default function Architecture() {
    const [active, setActive] = useState(systems[0]);

    // Arrow keys move between tabs, as screen reader users expect.
    const onKey = (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!d) return;
        e.preventDefault();
        const next = systems[(systems.indexOf(active) + d + systems.length) % systems.length];
        setActive(next);
        document.getElementById(`tab-${next.id}`)?.focus();
    };

    return (
        <Section id="architecture">
            <SectionTitle id="architecture" title="The systems behind the screens.">
                Seven patterns I design with, drawn as working diagrams. Select any part, or trace a request from start to finish.
            </SectionTitle>

            <div className="mt-14 grid gap-8 lg:grid-cols-[15rem_1fr] lg:gap-12">
                <div role="tablist" aria-label="Systems" onKeyDown={onKey} className="scrollbar-hide -mx-5 flex overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible">
                    {systems.map((s) => {
                        const on = s.id === active.id;
                        return (
                            <button
                                key={s.id} id={`tab-${s.id}`} role="tab" aria-selected={on} aria-controls="system-panel" tabIndex={on ? 0 : -1} onClick={() => setActive(s)}
                                className={`shrink-0 border-b-2 px-4 py-3 text-left transition-colors lg:border-b-0 lg:border-l-2 ${on ? "border-signal text-ink" : "border-line text-mute hover:text-ink"}`}
                            >
                                <span className="block whitespace-nowrap font-medium">{s.name}</span>
                                <span className="mt-0.5 hidden font-mono text-xs text-faint lg:block">{s.tech}</span>
                            </button>
                        );
                    })}
                </div>

                <div id="system-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="min-w-0">
                    <p className="mb-5 text-2xl font-semibold tracking-tight sm:text-3xl">{active.question}</p>
                    <SystemDiagram
                        key={active.id} system={active}
                        footer={
                            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-sm md:col-span-2">
                                {active.posts.map(getPost).filter(Boolean).map((post) => (
                                    <a key={post.slug} href={`#/blog/${post.slug}`} className="inline-flex items-center gap-1.5 py-1 text-mute transition-colors hover:text-signal">
                                        Read: {shortTitle(post)} <ArrowRight size={14} aria-hidden="true" />
                                    </a>
                                ))}
                            </div>
                        }
                    />
                </div>
            </div>
        </Section>
    );
}

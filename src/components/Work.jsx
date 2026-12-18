import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, Section, SectionTitle } from "./ui";
import { caseStudies, earlierWork } from "../data/projects";

// Preview of a case study: real product images where they exist, otherwise the shape of its architecture.
function Preview({ study }) {
    if (study.shots) {
        return (
            <div className="flex size-full items-start justify-center gap-5 overflow-hidden px-6 pt-10">
                {study.shots.slice(0, 2).map((s, i) => (
                    <img key={s.src} src={s.src} alt={s.alt} width="544" height="1173" loading="lazy" className={`w-[44%] max-w-60 rounded-[1.4rem] border border-white/15 ${i ? "mt-16" : ""}`} />
                ))}
            </div>
        );
    }
    if (study.mark) {
        return <img src={study.mark} alt={`${study.name} app mark: a tyre around the JK logo`} width="760" height="800" loading="lazy" className="size-full object-cover" />;
    }
    const nodes = Object.entries(study.diagram.nodes);
    const at = (n) => [70 + n.c * 115, 130 + n.r * 190];
    return (
        <svg viewBox="0 0 600 450" className="size-full" role="img" aria-label={`Outline of the ${study.name} architecture`}>
            {study.diagram.edges.map(([a, b]) => {
                const [x1, y1] = at(study.diagram.nodes[a]);
                const [x2, y2] = at(study.diagram.nodes[b]);
                return <path key={a + b} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={study.accent} strokeWidth="1.5" strokeOpacity="0.6" className="edge-flow" />;
            })}
            {nodes.map(([id, n]) => {
                const [x, y] = at(n);
                return (
                    <g key={id}>
                        <rect x={x - 48} y={y - 24} width="96" height="48" fill="#0c0f10" stroke={study.accent} strokeOpacity="0.8" />
                        <text x={x} y={y + 4} textAnchor="middle" fontSize="13.5" fill="#f0f3f1">{n.label}</text>
                    </g>
                );
            })}
        </svg>
    );
}

export default function Work() {
    const [active, setActive] = useState(caseStudies[0]);

    return (
        <Section id="work" className="border-t border-line">
            <SectionTitle id="work" title="Products people rely on at work." className="mb-14">
                Three enterprise apps for JK Tyre &amp; Industries. Each case study covers the problem, the architecture, the decisions and what they cost.
            </SectionTitle>

            <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,32rem)] lg:gap-16">
                <ol>
                    {caseStudies.map((study) => (
                        <li key={study.slug} className="border-t border-line last:border-b">
                            <a
                                href={`#/work/${study.slug}`} onPointerEnter={() => setActive(study)} onFocus={() => setActive(study)}
                                className="group block py-8 sm:py-10"
                            >
                                <span className="flex items-center justify-between gap-4">
                                    <span className={`display text-[clamp(2.4rem,6vw,5rem)] transition-[color,translate] duration-300 group-hover:translate-x-2 ${active.slug === study.slug ? "" : "lg:text-faint"} group-hover:text-ink`}>{study.name}</span>
                                    <ArrowRight aria-hidden="true" className="size-7 shrink-0 text-faint transition-[color,translate] duration-300 group-hover:translate-x-1 group-hover:text-signal" />
                                </span>
                                <span className="mt-4 block max-w-[52ch] text-lg leading-relaxed text-mute">{study.line}</span>
                                <span className="mt-4 block font-mono text-xs leading-relaxed text-faint">{study.role}. {study.stack.slice(0, 5).join(", ")}</span>
                                <span className="mt-6 block aspect-[4/3] overflow-hidden border border-line lg:hidden" style={{ background: `color-mix(in oklab, ${study.accent} 16%, #0b0e0f)` }}><Preview study={study} /></span>
                                <span className="mt-5 inline-block font-mono text-sm text-signal">Open case study</span>
                            </a>
                        </li>
                    ))}
                </ol>

                <div className="hidden lg:block" aria-hidden="true">
                    <div className="sticky top-24 aspect-[5/6] overflow-hidden border border-line transition-colors duration-500" style={{ background: `color-mix(in oklab, ${active.accent} 16%, #0b0e0f)` }}>
                        <AnimatePresence mode="wait">
                            <Motion.div key={active.slug} className="size-full" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                                <Preview study={active} />
                            </Motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            <Reveal className="mt-24">
                <h3 className="text-2xl font-semibold tracking-tight">Earlier work</h3>
                <ul className="mt-6 border-t border-line">
                    {earlierWork.map((w) => (
                        <li key={w.name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[14rem_1fr_18rem]">
                            <span className="font-medium">
                                {w.link ? <a href={w.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-signal">{w.name} <ArrowUpRight size={15} aria-hidden="true" /></a> : w.name}
                            </span>
                            <span className="text-mute">{w.what}</span>
                            <span className="font-mono text-xs leading-relaxed text-faint md:pt-1">{w.stack}</span>
                        </li>
                    ))}
                </ul>
            </Reveal>
        </Section>
    );
}

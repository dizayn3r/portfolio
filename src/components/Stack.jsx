import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Plus } from "lucide-react";
import { Section, SectionTitle } from "./ui";
import { SkillIcon } from "./SkillIcon";
import { allSkills, skillGroups } from "../data/skills";
import { layers, tech } from "../data/stack";
import { getPostForSkill } from "../posts";

// Draws a curve from the selected technology to each one it works with.
function useWires(active) {
    const board = useRef(null);
    const [wires, setWires] = useState([]);

    useLayoutEffect(() => {
        const draw = () => {
            const box = board.current.getBoundingClientRect();
            const chip = (name) => board.current.querySelector(`[data-tech="${name}"]`)?.getBoundingClientRect();
            const from = chip(active);
            if (!from) return;
            setWires(tech[active].links.map((name) => {
                const to = chip(name);
                const [x1, x2] = [from, to].map((r) => r.left - box.left + r.width / 2);
                // The same row: arc over the top. Otherwise: bottom edge to top edge.
                if (Math.abs(from.top - to.top) < 8) {
                    const y = from.top - box.top;
                    return `M${x1} ${y}C${x1} ${y - 22} ${x2} ${y - 22} ${x2} ${y}`;
                }
                const down = to.top > from.top;
                const y1 = (down ? from.bottom : from.top) - box.top;
                const y2 = (down ? to.top : to.bottom) - box.top;
                const mid = (y1 + y2) / 2;
                return `M${x1} ${y1}C${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
            }));
        };
        draw();
        const observer = new ResizeObserver(draw);
        observer.observe(board.current);
        return () => observer.disconnect();
    }, [active]);

    return [board, wires];
}

export default function Stack() {
    const [active, setActive] = useState("Flutter");
    const [board, wires] = useWires(active);
    const t = tech[active];
    const post = getPostForSkill(t.post ?? active);

    return (
        <Section id="stack">
            <SectionTitle id="stack" title="A stack is a set of relationships.">
                Select a technology to see what it works with and where I've used it.
            </SectionTitle>

            <div className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-[1fr_22rem]">
                <div ref={board} className="relative bg-panel">
                    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full max-sm:hidden" fill="none" stroke="var(--signal)">
                        {wires.map((d) => <path key={d} d={d} strokeWidth="1.5" strokeOpacity="0.75" className="edge-flow" />)}
                    </svg>
                    {layers.map((layer) => (
                        <div key={layer.name} className="grid gap-4 border-b border-line px-5 py-7 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:px-8">
                            <div>
                                <h3 className="font-semibold">{layer.name}</h3>
                                <p className="mt-0.5 text-sm text-faint">{layer.note}</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                {layer.items.map((name) => {
                                    const on = name === active;
                                    const near = t.links.includes(name);
                                    return (
                                        <button
                                            key={name} data-tech={name} onClick={() => setActive(name)} aria-pressed={on}
                                            className={`relative min-h-10 border px-3.5 py-2 font-mono text-[13px] transition-colors duration-200 ${on ? "border-signal bg-signal text-on-signal" : near ? "border-signal bg-panel text-ink" : "border-line bg-panel text-mute hover:border-mute hover:text-ink"}`}
                                        >
                                            {name}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                <div aria-live="polite" className="flex flex-col bg-bg p-6 sm:p-8">
                    <p className="text-3xl font-semibold tracking-tight">{active}</p>
                    <p className="mt-3 leading-relaxed text-mute">{t.use}</p>
                    <p className="label mt-7">Works with</p>
                    <p className="mt-1.5 text-sm leading-relaxed">{t.links.join(", ")}</p>
                    {t.where.length > 0 && (
                        <>
                            <p className="label mt-6">Used in</p>
                            <ul className="mt-1.5 text-sm leading-relaxed">
                                {t.where.map((w) => <li key={w}><a className="inline-block py-1 underline decoration-line underline-offset-4 hover:text-signal hover:decoration-signal" href={`#/work/${w.toLowerCase().replace(" ", "-")}`}>{w}</a></li>)}
                            </ul>
                        </>
                    )}
                    {post && (
                        <a href={`#/blog/${post.slug}`} className="btn mt-8 lg:mt-auto">Read what I wrote about it <ArrowRight size={15} aria-hidden="true" /></a>
                    )}
                </div>
            </div>

            <details className="group mt-6 border border-line bg-panel">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 font-medium sm:px-8 [&::-webkit-details-marker]:hidden">
                    <span>All {allSkills.length} skills, each with a post</span>
                    <Plus size={18} aria-hidden="true" className="shrink-0 text-signal transition-transform group-open:rotate-45" />
                </summary>
                <div className="space-y-9 border-t border-line px-5 py-8 sm:px-8">
                    {skillGroups.map((group) => (
                        <div key={group}>
                            <h3 className="mb-3 font-mono text-sm text-mute">{group}</h3>
                            <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {allSkills.filter((s) => s.category === group).map((s) => {
                                    const p = getPostForSkill(s.name);
                                    const body = (
                                        <>
                                            <span className="grid size-8 shrink-0 place-items-center rounded bg-[#eef0ee]"><SkillIcon name={s.name} size={20} /></span>
                                            <span className="min-w-0">
                                                <span className="block text-sm font-medium">{s.name}</span>
                                                <span className="block truncate text-xs text-faint">{s.usedIn ?? `${s.level}, ${s.years} year${s.years > 1 ? "s" : ""}`}</span>
                                            </span>
                                        </>
                                    );
                                    return (
                                        <li key={s.name} className="border-t border-line">
                                            {p ? <a href={`#/blog/${p.slug}`} className="flex items-center gap-3 py-2.5 transition-colors hover:text-signal">{body}</a> : <span className="flex items-center gap-3 py-2.5">{body}</span>}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </div>
            </details>
        </Section>
    );
}

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Section, SectionTitle } from "./ui";
import { areas, credentials, roles } from "../data/career";

export default function Journey() {
    const [open, setOpen] = useState(0);

    return (
        <Section id="journey" className="border-t border-line">
            <SectionTitle id="journey" title="From writing features to running delivery.">
                The bars show what I was answering for in each role.
            </SectionTitle>

            <div className="mt-14">
                <div aria-hidden="true" className="hidden grid-cols-[1fr_1.15fr] gap-12 pb-3 lg:grid">
                    <span />
                    <div className="grid grid-cols-5 gap-1.5 font-mono text-xs leading-snug text-mute">{areas.map((a) => <span key={a} className="self-end">{a}</span>)}</div>
                </div>
                <ol className="border-b border-line">
                    {roles.map((r, i) => {
                        const on = open === i;
                        return (
                            <li key={r.title} className="border-t border-line">
                                <h3>
                                    <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} aria-controls={`role-${i}`} className="group grid w-full items-center gap-x-12 gap-y-5 py-7 text-left lg:grid-cols-[1fr_1.15fr]">
                                        <span>
                                            <span className={`block text-2xl font-semibold tracking-tight transition-colors group-hover:text-signal sm:text-3xl ${on ? "text-signal" : ""}`}>{r.title}</span>
                                            <span className="mt-1.5 block text-mute">{r.company}</span>
                                            <span className="mt-1 block font-mono text-xs text-faint">{r.period}</span>
                                        </span>
                                        <span className="grid grid-cols-5 gap-1.5">
                                            {areas.map((a, n) => (
                                                <span key={a} className={`h-10 border transition-colors duration-500 lg:h-14 ${r.scope.includes(n) ? (on ? "border-signal bg-signal" : "border-signal/60 bg-signal/25") : "border-line"}`}>
                                                    <span className="sr-only">{r.scope.includes(n) ? `${a}. ` : ""}</span>
                                                </span>
                                            ))}
                                        </span>
                                    </button>
                                </h3>
                                <div id={`role-${i}`} className={`grid transition-[grid-template-rows] duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                    <div className={`overflow-hidden ${on ? "" : "invisible"}`}>
                                        <div className="grid gap-x-12 gap-y-6 pb-9 lg:grid-cols-[1fr_1.15fr]">
                                            <div>
                                                <p className="max-w-[46ch] text-lg leading-relaxed">{r.summary}</p>
                                                <p className="mt-4 text-sm text-faint lg:hidden">Covered: {r.scope.map((n) => areas[n].toLowerCase()).join(", ")}</p>
                                            </div>
                                            <ul className="space-y-2.5 text-mute">
                                                {r.did.map((d) => <li key={d} className="flex gap-3"><span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-signal" />{d}</li>)}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>

            <div id="credentials" className="scroll-mt-24 pt-20">
                <Reveal>
                    <h3 className="text-2xl font-semibold tracking-tight">Training and education</h3>
                    <ul className="mt-6 border-t border-line">
                        {credentials.map((c) => (
                            <li key={c.name} className="grid items-baseline gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[1fr_1fr_8rem_9rem]">
                                <span className="font-medium">{c.name}</span>
                                <span className="text-sm text-mute">{c.by}</span>
                                <span className="font-mono text-xs text-faint">{c.date}</span>
                                {c.image && <a href={c.image} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${c.name}`} className="inline-flex items-center gap-1 py-1 text-sm hover:text-signal">View certificate <ArrowUpRight size={14} aria-hidden="true" /></a>}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </Section>
    );
}

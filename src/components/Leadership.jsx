import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Corners, Section, SectionTitle } from "./ui";
import { groups, lifecycle } from "../data/career";

export default function Leadership() {
    const [i, setI] = useState(0);
    const stage = lifecycle[i];
    const step = (d) => setI((v) => (v + d + lifecycle.length) % lifecycle.length);

    return (
        <Section id="leadership" className="border-y border-line bg-panel">
            <SectionTitle id="leadership" title="Delivery is a system. I run it.">
                I lead a team of 6, including myself, and 4 projects. Every feature takes the same path, and at every stage someone has to own the next decision. Select a stage to see what I do there.
            </SectionTitle>

            <div className="mt-14 border border-line bg-bg">
                {/* The pipeline. It scrolls sideways on small screens. */}
                <div className="scrollbar-hide relative overflow-x-auto">
                    <table className="w-full min-w-[62rem] table-fixed border-collapse">
                        <caption className="sr-only">Who is involved at each stage of delivery</caption>
                        <thead>
                            <tr>
                                <td className="w-32" />
                                {lifecycle.map((s, n) => (
                                    <th key={s.name} scope="col" className="p-0 font-normal">
                                        <button
                                            onClick={() => setI(n)} aria-pressed={i === n}
                                            className={`relative flex h-20 w-full flex-col items-start justify-end gap-2 border-l border-line px-3 pb-3 text-left transition-colors ${i === n ? "bg-raised" : "hover:bg-raised/60"}`}
                                        >
                                            {i === n && <Corners />}
                                            <span aria-hidden="true" className="relative flex w-full items-center">
                                                <span className={`size-2.5 rotate-45 border border-signal transition-colors ${n <= i ? "bg-signal" : ""}`} />
                                                <span className={`ml-2 h-px flex-1 ${n < i ? "bg-signal" : "bg-line"}`} />
                                            </span>
                                            <span className="text-sm font-medium">{s.name}</span>
                                        </button>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {groups.map((group, g) => (
                                <tr key={group} className="border-t border-line">
                                    <th scope="row" className="px-4 text-left font-mono text-xs font-normal text-mute">{group}</th>
                                    {lifecycle.map((s, n) => (
                                        <td key={s.name} className={`h-12 border-l border-line px-3 transition-colors ${i === n ? "bg-raised" : ""}`}>
                                            {s.who.includes(g) && (
                                                <span className={`block h-1.5 transition-colors ${i === n ? "bg-signal" : "bg-faint/45"}`}><span className="sr-only">Involved</span></span>
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="grid border-t border-line lg:grid-cols-12" aria-live="polite">
                    <div className="p-6 sm:p-8 lg:col-span-5">
                        <p className="font-mono text-sm text-signal">{stage.name}</p>
                        <p className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{stage.lead}</p>
                    </div>
                    <ul className="space-y-3 border-line p-6 text-mute max-lg:pt-0 sm:p-8 lg:col-span-4 lg:border-l">
                        {stage.does.map((d) => <li key={d} className="flex gap-3"><span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-signal" />{d}</li>)}
                    </ul>
                    <div className="flex flex-col justify-between gap-6 border-t border-line p-6 sm:p-8 lg:col-span-3 lg:border-l lg:border-t-0">
                        <div>
                            <p className="label">Moves on when</p>
                            <p className="mt-2 font-medium">{stage.gate}</p>
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => step(-1)} aria-label="Previous stage" className="btn px-3.5"><ArrowLeft size={16} /></button>
                            <button onClick={() => step(1)} aria-label="Next stage" className="btn px-3.5"><ArrowRight size={16} /></button>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}

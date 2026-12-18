import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect } from "react";
import { Reveal } from "./ui";
import SystemDiagram from "./SystemDiagram";
import { caseStudies } from "../data/projects";

function Chapter({ title, children }) {
    return (
        <section className="border-t border-line py-16 sm:py-24">
            <div className="wrap">
                <Reveal><h2 className="display text-[clamp(2rem,4vw,3.4rem)]">{title}</h2></Reveal>
                <div className="mt-10">{children}</div>
            </div>
        </section>
    );
}

export default function CaseStudy({ study }) {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
        const before = document.title;
        document.title = `${study.name} case study | Shashi Kant`;
        return () => { document.title = before; };
    }, [study]);

    const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
    const system = { ...study.diagram, name: study.name };

    return (
        <main id="main" tabIndex={-1} className="outline-none">
            <header className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36">
                <div className="grid-field absolute inset-0 -z-10 [mask-image:linear-gradient(black,transparent)]" />
                <span aria-hidden="true" className="absolute inset-x-0 top-16 h-1" style={{ background: study.accent }} />
                <div className="wrap">
                    <a href="#work" className="inline-flex items-center gap-2 py-2 font-mono text-sm text-mute transition-colors hover:text-signal"><ArrowLeft size={15} aria-hidden="true" /> All work</a>
                    <h1 className="display mt-8 text-[clamp(3.2rem,12vw,10rem)]">{study.name}</h1>
                    <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-20">
                        <div>
                            <p className="max-w-[26ch] text-2xl font-medium leading-snug tracking-tight sm:text-4xl">{study.line}</p>
                            <p className="mt-7 max-w-[62ch] text-lg leading-relaxed text-mute">{study.overview}</p>
                        </div>
                        <dl className="grid content-start gap-5 text-sm">
                            {[["Product", study.kind], ["My role", study.role], ["Period", study.since], ["Built with", study.stack.join(", ")]].map(([k, v]) => (
                                <div key={k} className="border-t border-line pt-3"><dt className="label">{k}</dt><dd className="mt-1 leading-relaxed">{v}</dd></div>
                            ))}
                            {study.store && <a href={study.store} target="_blank" rel="noopener noreferrer" className="btn mt-2">View on Google Play <ArrowUpRight size={15} aria-hidden="true" /></a>}
                        </dl>
                    </div>
                </div>
            </header>

            <Chapter title="The problem">
                <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
                    <div className="space-y-5 text-lg leading-relaxed text-mute">{study.problem.map((t) => <p key={t}>{t}</p>)}</div>
                    <dl>
                        {study.challenges.map(([t, d]) => (
                            <div key={t} className="border-t border-line py-5 last:border-b">
                                <dt className="font-semibold">{t}</dt>
                                <dd className="mt-1.5 leading-relaxed text-mute">{d}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </Chapter>

            <Chapter title="How it fits together">
                <SystemDiagram system={system} />
                <p className="mt-4 text-sm text-faint">A simplified view. Internal service names and addresses are left out.</p>
            </Chapter>

            {study.shots && (
                <Chapter title="In the app">
                    <div className="scrollbar-hide -mx-5 flex snap-x gap-5 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-10 sm:px-0">
                        {study.shots.map((s, i) => (
                            <figure key={s.src} className={`w-64 shrink-0 snap-center sm:w-auto ${i === 1 ? "sm:mt-16" : ""}`}>
                                <img src={s.src} alt={s.alt} width="544" height="1173" loading="lazy" className="h-auto w-full rounded-[1.6rem] border border-line" />
                                <figcaption className="mt-4 text-sm leading-relaxed text-mute">{s.caption}</figcaption>
                            </figure>
                        ))}
                    </div>
                    <p className="mt-8 text-sm text-faint">{study.shotNote}</p>
                </Chapter>
            )}

            <Chapter title="What was delivered">
                <div className="grid gap-12 lg:grid-cols-[18rem_1fr] lg:gap-20">
                    <div>
                        <h3 className="font-mono text-sm text-signal">What I owned</h3>
                        <ul className="mt-4 space-y-3 leading-relaxed text-mute">{study.owned.map((o) => <li key={o}>{o}</li>)}</ul>
                    </div>
                    <dl className="grid gap-x-12 sm:grid-cols-2">
                        {study.features.map(([t, d]) => (
                            <div key={t} className="border-t border-line py-6"><dt className="text-xl font-semibold tracking-tight">{t}</dt><dd className="mt-2 leading-relaxed text-mute">{d}</dd></div>
                        ))}
                    </dl>
                </div>
            </Chapter>

            <Chapter title="Decisions, and their price">
                <div className="border-t border-line">
                    {study.decisions.map(([t, why, cost]) => (
                        <div key={t} className="grid gap-x-12 gap-y-3 border-b border-line py-7 lg:grid-cols-3">
                            <h3 className="text-xl font-semibold leading-snug tracking-tight">{t}</h3>
                            <p className="leading-relaxed text-mute"><span className="label mb-1 block">Why</span>{why}</p>
                            <p className="leading-relaxed text-mute"><span className="label mb-1 block">Cost</span>{cost}</p>
                        </div>
                    ))}
                </div>
            </Chapter>

            <Chapter title="Getting it to production">
                <ol className="flex flex-col lg:flex-row">
                    {study.delivery.map(([t, d]) => (
                        <li key={t} className="relative flex-1 border-l border-line pb-8 pl-6 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-7">
                            <span aria-hidden="true" className="absolute -left-[5px] top-1.5 size-2.5 rotate-45 bg-signal lg:-top-[5px] lg:left-0" />
                            <h3 className="font-semibold">{t}</h3>
                            <p className="mt-1.5 leading-relaxed text-mute">{d}</p>
                        </li>
                    ))}
                </ol>
            </Chapter>

            <Chapter title="What changed">
                <ul className="grid gap-10 sm:grid-cols-2">
                    {study.impact.map((t) => <li key={t} className="border-t-2 border-signal pt-5 text-xl font-medium leading-snug tracking-tight">{t}</li>)}
                </ul>
            </Chapter>

            <a href={`#/work/${next.slug}`} className="group block border-t border-line bg-panel py-16 transition-colors hover:bg-raised sm:py-24">
                <span className="wrap flex items-end justify-between gap-6">
                    <span>
                        <span className="label">Next case study</span>
                        <span className="display mt-3 block text-[clamp(2.4rem,8vw,6rem)]">{next.name}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="mb-3 size-9 shrink-0 text-signal transition-transform duration-300 group-hover:translate-x-2" />
                </span>
            </a>
        </main>
    );
}

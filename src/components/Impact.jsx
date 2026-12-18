import { useState } from "react";
import { Corners, Reveal, Section, SectionTitle } from "./ui";
import { profile } from "../data/profile";

// What each area of responsibility covers. `lit` says which part of the picture it highlights.
const lenses = [
    { id: "people", label: "Team of 6", title: "People", lit: "team", text: "I assign the work, review the code and remove what's blocking people. Flutter, Node.js and QA work from one set of priorities." },
    { id: "projects", label: "4 projects", title: "Projects", lit: "projects", text: "JK Mobility, Tyre Pulse, JK Growth and JK Connect run at the same time. I plan their sprints, balance people between them and answer for their releases." },
    { id: "platform", label: "3 layers", title: "Platform", lit: "platform", text: "I make technical decisions across mobile, backend and infrastructure, so a feature is designed as one system." },
];

const ownership = [
    ["Mobile", "App architecture, device integrations, state management", "Store releases and over-the-air fixes"],
    ["Backend", "API contracts, business rules, data models", "Scheduled jobs and integrations"],
    ["Infrastructure", "AWS services, containers, pipelines", "Error tracking, traces and alerts"],
    ["Delivery", "Sprint plans, reviews, QA and UAT", "Release decisions and escalations"],
];

// Five people plus the lead make the team of 6.
const engineers = Array.from({ length: 5 }, (_, i) => 60 + i * 110);
const projects = [["JK Mobility", 80], ["Tyre Pulse", 213], ["JK Growth", 346], ["JK Connect", 479]];
const platform = ["Mobile", "Backend", "Infrastructure"];

function SpanDiagram({ lit }) {
    const on = (key) => `transition-opacity duration-500 ${lit === key ? "opacity-100" : "opacity-25"}`;
    return (
        <svg viewBox="0 0 560 330" className="h-auto w-full" role="img" aria-label="One tech lead connected to five teammates, four projects and three platform layers">
            <g className={on("team")} fill="none" stroke="var(--signal)">
                {engineers.map((x) => <path key={x} d={`M280 140 C280 95 ${x} 100 ${x} 62`} strokeOpacity="0.55" className={lit === "team" ? "edge-flow" : ""} />)}
                {engineers.map((x) => (
                    <g key={x} strokeWidth="1.5" fill="var(--panel)">
                        <circle cx={x} cy="32" r="8" />
                        <path d={`M${x - 14} 62a14 14 0 0 1 28 0z`} />
                    </g>
                ))}
            </g>

            <g className={on("projects")} fill="none" stroke="var(--signal)">
                {projects.map(([, x]) => <path key={x} d={`M280 186 C280 215 ${x} 200 ${x} 222`} strokeOpacity="0.55" className={lit === "projects" ? "edge-flow" : ""} />)}
                {projects.map(([name, x]) => (
                    <g key={x}>
                        <rect x={x - 56} y="222" width="112" height="36" fill="var(--panel)" strokeWidth="1.5" />
                        <text x={x} y="245" textAnchor="middle" stroke="none" className="fill-ink font-mono text-[16px] sm:text-[12px]">{name}</text>
                    </g>
                ))}
            </g>

            <g className={on("platform")} stroke="var(--signal)">
                {platform.map((name, i) => (
                    <g key={name}>
                        <rect x={24 + i * 173} y="284" width="165" height="32" fill="var(--panel)" strokeWidth="1.5" />
                        <text x={106 + i * 173} y="304" textAnchor="middle" stroke="none" className="fill-ink font-mono text-[18px] sm:text-[12px]">{name}</text>
                    </g>
                ))}
            </g>

            <rect x="216" y="140" width="128" height="46" fill="var(--signal)" />
            <text x="280" y="168" textAnchor="middle" className="fill-on-signal font-mono text-[14px] font-semibold">Tech Lead</text>
        </svg>
    );
}

export default function Impact() {
    const [active, setActive] = useState(lenses[0]);

    return (
        <Section id="impact">
            <SectionTitle id="impact" title="One role, from the first sprint to the last alert." />

            <div className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-12">
                <div className="bg-panel p-5 sm:p-8 lg:col-span-8">
                    <SpanDiagram lit={active.lit} />
                    <div className="mt-6 grid gap-px bg-line sm:grid-cols-3" role="group" aria-label="Area of responsibility">
                        {lenses.map((lens) => (
                            <button
                                key={lens.id} onClick={() => setActive(lens)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(lens)} aria-pressed={active.id === lens.id}
                                className={`relative px-4 py-4 text-left transition-colors ${active.id === lens.id ? "bg-raised" : "bg-panel"}`}
                            >
                                {active.id === lens.id && <Corners />}
                                <span className="block font-mono text-xs text-mute">{lens.title}</span>
                                <span className="mt-1 block text-xl font-semibold tracking-tight">{lens.label}</span>
                            </button>
                        ))}
                    </div>
                    <p aria-live="polite" className="mt-5 min-h-[4.5rem] max-w-[62ch] leading-relaxed text-mute">{active.text}</p>
                </div>

                <figure className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden bg-panel lg:col-span-4">
                    <img src="/portrait.webp" alt="Shashi Kant" width="720" height="864" loading="lazy" className="absolute inset-0 size-full object-cover object-[50%_20%]" />
                    <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black via-black/70 to-transparent" />
                    <figcaption className="relative p-6 text-white">
                        <p className="text-2xl font-semibold tracking-tight">{profile.name}</p>
                        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 font-mono text-xs">
                            <dt className="text-white/65">Role</dt><dd>Tech Lead, Team Lead</dd>
                            <dt className="text-white/65">At</dt><dd>{profile.company}</dd>
                            <dt className="text-white/65">Building for</dt><dd>JK Tyre &amp; Industries</dd>
                            <dt className="text-white/65">Based in</dt><dd>{profile.location}</dd>
                            <dt className="text-white/65">Open to</dt><dd>New roles and freelance work, remote or on site</dd>
                        </dl>
                    </figcaption>
                </figure>
            </div>

            <Reveal className="mt-14">
                <table className="w-full text-left">
                    <caption className="mb-4 text-left text-xl font-semibold tracking-tight">What I answer for</caption>
                    <thead className="hidden font-mono text-xs text-faint sm:table-header-group">
                        <tr className="border-b border-line"><th scope="col" className="w-1/4 py-3 font-normal">Area</th><th scope="col" className="font-normal">Before release</th><th scope="col" className="font-normal">After release</th></tr>
                    </thead>
                    <tbody>
                        {ownership.map(([area, before, after]) => (
                            <tr key={area} className="grid gap-1 border-b border-line py-5 sm:table-row">
                                <th scope="row" className="text-lg font-semibold tracking-tight sm:py-5">{area}</th>
                                <td className="pr-6 text-mute">{before}</td>
                                <td className="text-mute"><span className="text-faint sm:hidden">Then: </span>{after}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Reveal>
        </Section>
    );
}

// Inline SVG diagrams for the Design Systems series.
// Text and outlines use Tailwind classes so they follow the site's light/dark theme.

import { font, title, muted, line, arrow, Box, Arrowhead } from "./kit";

/* 1. The four layers of a design system */
const layers = [
    { name: "Documentation & governance", sub: "docs site · ownership · versioning · contribution process", color: "#f59e0b" },
    { name: "Patterns & guidelines",      sub: "forms · empty states · layouts · accessibility rules",     color: "#8b5cf6" },
    { name: "Components",                 sub: "Button · Input · Card · Modal · Table",                      color: "#3b82f6" },
    { name: "Design tokens",              sub: "color · spacing · typography · radius · shadow · motion",    color: "#ec4899" },
];

export function LayersDiagram() {
    return (
        <svg viewBox="0 0 720 300" role="img" aria-label="Four layers of a design system, from design tokens at the base up to documentation and governance" fontFamily={font} className="w-full h-auto">
            {layers.map((l, i) => {
                const inset = (3 - i) * 40;
                const y = 20 + i * 64;
                return (
                    <g key={l.name}>
                        <rect x={20 + inset} y={y} width={680 - inset * 2} height={52} rx={12} fill={l.color} fillOpacity={0.14} stroke={l.color} strokeWidth={1.5} />
                        <text x={360} y={y + 23} textAnchor="middle" fontSize={15} fontWeight={700} className={title}>{l.name}</text>
                        <text x={360} y={y + 41} textAnchor="middle" fontSize={11.5} className={muted}>{l.sub}</text>
                    </g>
                );
            })}
            <text x={360} y={292} textAnchor="middle" fontSize={11} fontWeight={600} letterSpacing={2} className={muted}>EACH LAYER BUILDS ON THE ONE BELOW</text>
        </svg>
    );
}

/* 2. How a token travels from design to every screen */
const steps = [
    { name: "Figma",      sub: "styles & variables", color: "#ec4899" },
    { name: "Tokens",     sub: "tokens.json",        color: "#8b5cf6" },
    { name: "Themes",     sub: "CSS variables",      color: "#6366f1" },
    { name: "Components", sub: "Button, Card…",      color: "#3b82f6" },
    { name: "Screens",    sub: "every page",         color: "#10b981" },
];

export function TokenFlowDiagram() {
    const w = 118, gap = 24, y = 30, h = 66;
    return (
        <svg viewBox="0 0 720 248" role="img" aria-label="Token flow: Figma to tokens to themes to components to screens" fontFamily={font} className="w-full h-auto">
            <defs>
                <marker id="ds-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0L10 5L0 10z" className="fill-gray-400 dark:fill-gray-500" />
                </marker>
            </defs>

            {steps.map((s, i) => {
                const x = 10 + i * (w + gap);
                return (
                    <g key={s.name}>
                        <rect x={x} y={y} width={w} height={h} rx={12} fill={s.color} fillOpacity={0.14} stroke={s.color} strokeWidth={1.5} />
                        <text x={x + w / 2} y={y + 29} textAnchor="middle" fontSize={14} fontWeight={700} className={title}>{s.name}</text>
                        <text x={x + w / 2} y={y + 48} textAnchor="middle" fontSize={11} className={muted}>{s.sub}</text>
                        {i < steps.length - 1 && (
                            <line x1={x + w + 3} y1={y + h / 2} x2={x + w + gap - 3} y2={y + h / 2} strokeWidth={1.5} markerEnd="url(#ds-arrow)" className="stroke-gray-400 dark:stroke-gray-500" />
                        )}
                    </g>
                );
            })}

            {/* Light / dark themes produced from the same tokens */}
            <g transform="translate(294 110)">
                <rect x={0} y={0} width={54} height={40} rx={8} fill="#ffffff" stroke="#cbd5e1" />
                <rect x={10} y={24} width={34} height={8} rx={4} fill="#2563eb" />
                <rect x={10} y={10} width={26} height={5} rx={2.5} fill="#0f172a" />
                <rect x={64} y={0} width={54} height={40} rx={8} fill="#0f172a" stroke="#334155" />
                <rect x={74} y={24} width={34} height={8} rx={4} fill="#3b82f6" />
                <rect x={74} y={10} width={26} height={5} rx={2.5} fill="#f8fafc" />
                <text x={27} y={56} textAnchor="middle" fontSize={10} className={muted}>light</text>
                <text x={91} y={56} textAnchor="middle" fontSize={10} className={muted}>dark</text>
            </g>

            {/* Feedback loop */}
            <path d="M 637 100 C 637 228, 211 228, 211 101" fill="none" strokeWidth={1.5} strokeDasharray="5 5" markerEnd="url(#ds-arrow)" className="stroke-gray-400 dark:stroke-gray-500" />
            <text x={424} y={240} textAnchor="middle" fontSize={11.5} fontWeight={600} className="fill-pink-600 dark:fill-pink-400">change a token once → every screen updates</text>
        </svg>
    );
}

/* 3. Without vs with a design system */
const messyButtons = [
    { x: 30,  y: 70,  w: 96,  h: 34, r: 4,  fill: "#2563eb", label: "Submit" },
    { x: 150, y: 64,  w: 82,  h: 40, r: 12, fill: "#3b82f6", label: "Save" },
    { x: 252, y: 74,  w: 66,  h: 30, r: 0,  fill: "#1d4ed8", label: "OK" },
    { x: 40,  y: 134, w: 120, h: 38, r: 19, fill: "#4f46e5", label: "Continue" },
    { x: 182, y: 140, w: 92,  h: 30, r: 6,  fill: "#0ea5e9", label: "Send" },
    { x: 70,  y: 196, w: 108, h: 32, r: 2,  fill: "#6366f1", label: "Confirm" },
    { x: 200, y: 192, w: 104, h: 36, r: 9,  fill: "#2b6cb0", label: "Apply" },
];

export function BeforeAfterDiagram() {
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="Without a design system: seven inconsistent buttons. With a design system: one Button component with three variants" fontFamily={font} className="w-full h-auto">
            {/* Without */}
            <rect x={10} y={10} width={340} height={250} rx={16} fill="none" strokeWidth={1.5} className={line} />
            <text x={30} y={42} fontSize={13} fontWeight={700} className="fill-red-500 dark:fill-red-400">✕  Without a system</text>
            {messyButtons.map((b) => (
                <g key={b.label}>
                    <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.r} fill={b.fill} />
                    <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 4.5} textAnchor="middle" fontSize={12} fontWeight={600} fill="#ffffff">{b.label}</text>
                </g>
            ))}
            <text x={180} y={248} textAnchor="middle" fontSize={11} className={muted}>7 buttons · 7 colors · 7 radii</text>

            {/* With */}
            <rect x={370} y={10} width={340} height={250} rx={16} fill="none" strokeWidth={1.5} className={line} />
            <text x={390} y={42} fontSize={13} fontWeight={700} className="fill-emerald-600 dark:fill-emerald-400">✓  With a system</text>

            <rect x={410} y={70} width={120} height={36} rx={8} fill="#2563eb" />
            <text x={470} y={92.5} textAnchor="middle" fontSize={12} fontWeight={600} fill="#ffffff">Primary</text>
            <rect x={410} y={120} width={120} height={36} rx={8} fill="none" stroke="#2563eb" strokeWidth={1.5} />
            <text x={470} y={142.5} textAnchor="middle" fontSize={12} fontWeight={600} className="fill-blue-600 dark:fill-blue-400">Secondary</text>
            <rect x={410} y={170} width={120} height={36} rx={8} fill="#2563eb" fillOpacity={0.08} />
            <text x={470} y={192.5} textAnchor="middle" fontSize={12} fontWeight={600} className="fill-blue-600 dark:fill-blue-400">Ghost</text>

            <text x={550} y={92} fontSize={11} fontFamily="ui-monospace, Menlo, monospace" className={muted}>variant="primary"</text>
            <text x={550} y={142} fontSize={11} fontFamily="ui-monospace, Menlo, monospace" className={muted}>variant="secondary"</text>
            <text x={550} y={192} fontSize={11} fontFamily="ui-monospace, Menlo, monospace" className={muted}>variant="ghost"</text>

            <text x={540} y={248} textAnchor="middle" fontSize={11} className={muted}>1 component · 3 variants · shared tokens</text>
        </svg>
    );
}


/* Part 2: primitive → semantic → component tokens */
const tierRows = [
    { p: "blue.600", swatch: "#2563eb", s: "action.primary",  c: "button.bg" },
    { p: "gray.900", swatch: "#0f172a", s: "text.primary",    c: "card.title" },
    { p: "white",    swatch: "#ffffff", s: "surface.default", c: "card.bg" },
    { p: "space.4",  swatch: null,      s: "space.inset.md",  c: "button.padding" },
];

export function TokenTiersDiagram() {
    const cols = [
        { x: 20,  label: "PRIMITIVE", color: "#ec4899" },
        { x: 265, label: "SEMANTIC",  color: "#8b5cf6" },
        { x: 510, label: "COMPONENT", color: "#3b82f6" },
    ];
    const w = 190, h = 38;
    return (
        <svg viewBox="0 0 720 268" role="img" aria-label="Primitive tokens like blue.600 map to semantic tokens like action.primary, which map to component tokens like button.bg" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="ds-arrow-tiers" />
            {cols.map((c) => (
                <text key={c.label} x={c.x + w / 2} y={26} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing={2} fill={c.color}>{c.label}</text>
            ))}
            {tierRows.map((r, i) => {
                const y = 44 + i * 52;
                return (
                    <g key={r.p}>
                        <rect x={20} y={y} width={w} height={h} rx={10} fill="#ec4899" fillOpacity={0.12} stroke="#ec4899" strokeWidth={1.5} />
                        {r.swatch
                            ? <circle cx={44} cy={y + h / 2} r={9} fill={r.swatch} className="stroke-gray-300 dark:stroke-white/30" />
                            : <path d={`M36 ${y + 13}v12M52 ${y + 13}v12M36 ${y + 19}h16`} stroke="#ec4899" strokeWidth={1.5} />}
                        <text x={64} y={y + 23.5} fontSize={12.5} fontWeight={600} fontFamily="ui-monospace, Menlo, monospace" className={title}>{r.p}</text>

                        <rect x={265} y={y} width={w} height={h} rx={10} fill="#8b5cf6" fillOpacity={0.12} stroke="#8b5cf6" strokeWidth={1.5} />
                        <text x={360} y={y + 23.5} textAnchor="middle" fontSize={12.5} fontWeight={600} fontFamily="ui-monospace, Menlo, monospace" className={title}>{r.s}</text>

                        <rect x={510} y={y} width={w} height={h} rx={10} fill="#3b82f6" fillOpacity={0.12} stroke="#3b82f6" strokeWidth={1.5} />
                        <text x={605} y={y + 23.5} textAnchor="middle" fontSize={12.5} fontWeight={600} fontFamily="ui-monospace, Menlo, monospace" className={title}>{r.c}</text>

                        <line x1={455} y1={y + h / 2} x2={213} y2={y + h / 2} strokeWidth={1.5} markerEnd="url(#ds-arrow-tiers)" className={arrow} />
                        <line x1={700 - w} y1={y + h / 2} x2={458} y2={y + h / 2} strokeWidth={1.5} markerEnd="url(#ds-arrow-tiers)" className={arrow} />
                    </g>
                );
            })}
            <text x={360} y={258} textAnchor="middle" fontSize={11} className={muted}>each tier refers only to the tier on its left · components never read primitives directly</text>
        </svg>
    );
}

/* Part 3: anatomy of a Button */
export function ButtonAnatomyDiagram() {
    const bx = 250, by = 105, bw = 220, bh = 52;
    const callout = "stroke-pink-500 dark:stroke-pink-400";
    const label = "fill-pink-600 dark:fill-pink-400";
    const mono = "ui-monospace, Menlo, monospace";
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="Button anatomy: background, radius, padding, icon, label and focus ring, each mapped to a token" fontFamily={font} className="w-full h-auto">
            {/* focus ring */}
            <rect x={bx - 6} y={by - 6} width={bw + 12} height={bh + 12} rx={15} fill="none" stroke="#93c5fd" strokeWidth={2.5} strokeDasharray="6 4" />
            {/* button */}
            <rect x={bx} y={by} width={bw} height={bh} rx={10} fill="#2563eb" />
            <circle cx={bx + 40} cy={by + bh / 2} r={9} fill="none" stroke="#ffffff" strokeWidth={2} />
            <path d={`M${bx + 36} ${by + bh / 2}l3 3l5 -6`} fill="none" stroke="#ffffff" strokeWidth={2} strokeLinecap="round" />
            <text x={bx + 122} y={by + bh / 2 + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill="#ffffff">Save changes</text>
            {/* padding marker */}
            <path d={`M${bx} ${by + bh + 18}v8M${bx + 24} ${by + bh + 18}v8M${bx} ${by + bh + 22}h24`} strokeWidth={1.5} className={callout} />

            {/* callouts */}
            <line x1={bx + 150} y1={by + 14} x2={bx + 150} y2={52} strokeWidth={1} className={callout} />
            <text x={bx + 150} y={44} textAnchor="middle" fontSize={11.5} fontFamily={mono} className={label}>color.action.primary</text>

            <line x1={bx + bw - 3} y1={by + 3} x2={600} y2={70} strokeWidth={1} className={callout} />
            <text x={604} y={66} fontSize={11.5} fontFamily={mono} className={label}>radius.md</text>

            <line x1={bx + 40} y1={by + bh / 2 - 10} x2={140} y2={70} strokeWidth={1} className={callout} />
            <text x={136} y={66} textAnchor="end" fontSize={11.5} fontFamily={mono} className={label}>icon.size.sm</text>

            <line x1={bx + 12} y1={by + bh + 26} x2={150} y2={215} strokeWidth={1} className={callout} />
            <text x={146} y={219} textAnchor="end" fontSize={11.5} fontFamily={mono} className={label}>space.4</text>

            <line x1={bx + 122} y1={by + bh - 12} x2={bx + 122} y2={210} strokeWidth={1} className={callout} />
            <text x={bx + 122} y={224} textAnchor="middle" fontSize={11.5} fontFamily={mono} className={label}>font.label · text.inverse</text>

            <line x1={bx + bw + 6} y1={by + bh} x2={590} y2={200} strokeWidth={1} className={callout} />
            <text x={594} y={204} fontSize={11.5} fontFamily={mono} className={label}>focus.ring</text>

            <text x={360} y={258} textAnchor="middle" fontSize={11} className={muted}>every visible property maps to a token</text>
        </svg>
    );
}

/* Part 4: one component, two themes */
const themeRows = [
    { token: "surface.default", light: "#ffffff", lightName: "white",    dark: "#0f0f17", darkName: "gray.950" },
    { token: "text.primary",    light: "#0f172a", lightName: "gray.900", dark: "#f1f5f9", darkName: "gray.50" },
    { token: "action.primary",  light: "#2563eb", lightName: "blue.600", dark: "#3b82f6", darkName: "blue.500" },
];

export function ThemingDiagram() {
    return (
        <svg viewBox="0 0 720 250" role="img" aria-label="A Card component reads semantic tokens, which map to different primitive colors in the light and dark themes" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="ds-arrow-theme" />

            {/* Component */}
            <text x={95} y={30} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing={2} className={muted}>COMPONENT</text>
            <rect x={20} y={50} width={150} height={150} rx={14} fill="none" strokeWidth={1.5} className={line} />
            <rect x={36} y={68} width={90} height={10} rx={5} className="fill-gray-800 dark:fill-gray-200" />
            <rect x={36} y={90} width={118} height={7} rx={3.5} className="fill-gray-300 dark:fill-white/20" />
            <rect x={36} y={104} width={100} height={7} rx={3.5} className="fill-gray-300 dark:fill-white/20" />
            <rect x={36} y={150} width={76} height={30} rx={8} fill="#2563eb" />
            <text x={95} y={225} textAnchor="middle" fontSize={12} fontFamily="ui-monospace, Menlo, monospace" className={title}>&lt;Card /&gt;</text>
            <line x1={174} y1={125} x2={208} y2={125} strokeWidth={1.5} markerEnd="url(#ds-arrow-theme)" className={arrow} />

            {/* Semantic tokens */}
            <text x={305} y={30} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing={2} fill="#8b5cf6">SEMANTIC TOKENS</text>
            {themeRows.map((r, i) => {
                const y = 56 + i * 52;
                return (
                    <g key={r.token}>
                        <rect x={212} y={y} width={186} height={38} rx={10} fill="#8b5cf6" fillOpacity={0.12} stroke="#8b5cf6" strokeWidth={1.5} />
                        <text x={305} y={y + 23.5} textAnchor="middle" fontSize={12.5} fontWeight={600} fontFamily="ui-monospace, Menlo, monospace" className={title}>{r.token}</text>

                        <line x1={400} y1={y + 19} x2={448} y2={y + 19} strokeWidth={1.2} strokeDasharray="4 3" className={arrow} />
                        <circle cx={466} cy={y + 19} r={12} fill={r.light} className="stroke-gray-300 dark:stroke-white/30" />
                        <text x={486} y={y + 23} fontSize={11.5} fontFamily="ui-monospace, Menlo, monospace" className={muted}>{r.lightName}</text>

                        <line x1={548} y1={y + 19} x2={576} y2={y + 19} strokeWidth={1.2} strokeDasharray="4 3" className={arrow} />
                        <circle cx={594} cy={y + 19} r={12} fill={r.dark} className="stroke-gray-300 dark:stroke-white/30" />
                        <text x={614} y={y + 23} fontSize={11.5} fontFamily="ui-monospace, Menlo, monospace" className={muted}>{r.darkName}</text>
                    </g>
                );
            })}
            <text x={500} y={30} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing={2} className={muted}>LIGHT</text>
            <text x={628} y={30} textAnchor="middle" fontSize={11} fontWeight={700} letterSpacing={2} className={muted}>DARK</text>

            <text x={455} y={232} textAnchor="middle" fontSize={11.5} fontWeight={600} className="fill-pink-600 dark:fill-pink-400">switching theme changes only this mapping</text>
        </svg>
    );
}

/* Part 5: one story file feeds docs, playground and tests */
const docsOutputs = [
    { name: "Docs page",          sub: "autodocs + MDX guidelines",     color: "#f59e0b" },
    { name: "Playground",         sub: "controls for every prop",       color: "#8b5cf6" },
    { name: "Accessibility checks", sub: "axe on every story",          color: "#10b981" },
    { name: "Visual regression",  sub: "screenshot diff on each PR",    color: "#3b82f6" },
    { name: "Interaction tests",  sub: "play functions click and type", color: "#ec4899" },
];

export function DocsPipelineDiagram() {
    return (
        <svg viewBox="0 0 720 280" role="img" aria-label="One Button.stories file produces a docs page, a playground, accessibility checks, visual regression tests and interaction tests" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="ds-arrow-docs" />
            <Box x={30} y={113} w={200} h={54} color="#6366f1" name="Button.stories.jsx" sub="written once" />
            {docsOutputs.map((o, i) => {
                const y = 12 + i * 52;
                return (
                    <g key={o.name}>
                        <path d={`M 232 140 C 320 140, 320 ${y + 22}, 418 ${y + 22}`} fill="none" strokeWidth={1.5} markerEnd="url(#ds-arrow-docs)" className={arrow} />
                        <Box x={422} y={y} w={270} h={44} color={o.color} name={o.name} sub={o.sub} />
                    </g>
                );
            })}
        </svg>
    );
}

/* Part 6: contribution flow */
const govSteps = [
    { name: "Request",        sub: "a team needs something",   color: "#ec4899" },
    { name: "Check existing", sub: "can a current part do it?", color: "#f59e0b" },
    { name: "Proposal / RFC", sub: "API, a11y, design review", color: "#8b5cf6" },
    { name: "Build & review", sub: "tokens, tests, stories",   color: "#6366f1" },
    { name: "Release",        sub: "changeset → semver bump",  color: "#3b82f6" },
    { name: "Adopt",          sub: "codemods, docs, feedback", color: "#10b981" },
];

export function GovernanceDiagram() {
    const w = 190, h = 58;
    const pos = [
        { x: 20,  y: 30 }, { x: 265, y: 30 }, { x: 510, y: 30 },
        { x: 510, y: 150 }, { x: 265, y: 150 }, { x: 20, y: 150 },
    ];
    return (
        <svg viewBox="0 0 720 250" role="img" aria-label="Contribution flow: request, check existing, proposal, build and review, release, adopt" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="ds-arrow-gov" />
            {govSteps.map((s, i) => (
                <Box key={s.name} x={pos[i].x} y={pos[i].y} w={w} h={h} color={s.color} name={`${i + 1}. ${s.name}`} sub={s.sub} />
            ))}
            <line x1={213} y1={59} x2={262} y2={59} strokeWidth={1.5} markerEnd="url(#ds-arrow-gov)" className={arrow} />
            <line x1={458} y1={59} x2={507} y2={59} strokeWidth={1.5} markerEnd="url(#ds-arrow-gov)" className={arrow} />
            <line x1={605} y1={91} x2={605} y2={147} strokeWidth={1.5} markerEnd="url(#ds-arrow-gov)" className={arrow} />
            <line x1={507} y1={179} x2={458} y2={179} strokeWidth={1.5} markerEnd="url(#ds-arrow-gov)" className={arrow} />
            <line x1={262} y1={179} x2={213} y2={179} strokeWidth={1.5} markerEnd="url(#ds-arrow-gov)" className={arrow} />
            {/* shortcut: it already exists */}
            <path d="M 360 91 C 360 125, 140 115, 115 147" fill="none" strokeWidth={1.2} strokeDasharray="5 4" markerEnd="url(#ds-arrow-gov)" className={arrow} />
            <text x={372} y={128} textAnchor="start" fontSize={10.5} fontWeight={600} className="fill-emerald-600 dark:fill-emerald-400">already exists → use it</text>
            <text x={360} y={240} textAnchor="middle" fontSize={11} className={muted}>check what already exists before building something new</text>
        </svg>
    );
}

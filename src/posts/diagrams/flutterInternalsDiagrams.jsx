// Inline SVG diagrams for the Flutter Under the Hood series.
import { font, mono, title, muted, line, arrow, Box, Arrowhead } from "./kit";

const label = (x, y, text, anchor = "middle", cls = muted, size = 10.5) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} className={cls}>{text}</text>
);

/* Part 1: widget, element and render trees */
const trees = [
    { x: 20, name: "Widget tree", note: "immutable, rebuilt often", color: "#3b82f6", nodes: ["VehicleTile", "ListTile", "Text"] },
    { x: 260, name: "Element tree", note: "long-lived, holds State", color: "#8b5cf6", nodes: ["StatelessElement", "StatelessElement", "StatelessElement"] },
    { x: 500, name: "Render tree", note: "layout and paint", color: "#10b981", nodes: ["—", "RenderListTile", "RenderParagraph"] },
];

export function ThreeTreesDiagram() {
    return (
        <svg viewBox="0 0 720 290" role="img" aria-label="Three parallel trees: widgets describe the UI, elements connect each widget to its place and state, render objects lay out and paint" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fi-arrow-trees" />
            {trees.map((t) => (
                <g key={t.name}>
                    <text x={t.x + 100} y={24} textAnchor="middle" fontSize={14} fontWeight={700} className={title}>{t.name}</text>
                    {label(t.x + 100, 42, t.note, "middle", muted, 11)}
                    {t.nodes.map((n, i) => {
                        const y = 60 + i * 66;
                        const empty = n === "—";
                        return (
                            <g key={i}>
                                {empty ? (
                                    <>
                                        <rect x={t.x + 30} y={y} width={140} height={40} rx={10} fill="none" strokeDasharray="4 4" className={line} strokeWidth={1.3} />
                                        {label(t.x + 100, y + 24, "no render object", "middle", muted, 10.5)}
                                    </>
                                ) : (
                                    <Box x={t.x + 30} y={y} w={140} h={40} color={t.color} name={n} nameSize={n.length > 14 ? 11 : 12} />
                                )}
                                {i < t.nodes.length - 1 && <line x1={t.x + 100} y1={y + 42} x2={t.x + 100} y2={y + 64} strokeWidth={1.3} className={line} />}
                            </g>
                        );
                    })}
                </g>
            ))}
            {[80, 146, 212].map((y, i) => (
                <g key={y}>
                    <line x1={202} y1={y} x2={287} y2={y} strokeWidth={1.3} strokeDasharray="4 3" markerEnd="url(#fi-arrow-trees)" className={arrow} />
                    {i > 0 && <line x1={442} y1={y} x2={527} y2={y} strokeWidth={1.3} strokeDasharray="4 3" markerEnd="url(#fi-arrow-trees)" className={arrow} />}
                </g>
            ))}
            {label(360, 272, "On rebuild: same type and key → keep the element and update it. Otherwise → replace it.", "middle", muted, 11)}
        </svg>
    );
}

/* Part 2: event loop */
export function EventLoopDiagram() {
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="The main isolate runs synchronous code, then drains the microtask queue, then takes one event from the event queue, in a loop; heavy work goes to a separate isolate" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fi-arrow-loop" />
            <rect x={20} y={20} width={470} height={230} rx={16} fill="#06b6d4" fillOpacity={0.06} stroke="#06b6d4" strokeWidth={1.4} />
            <text x={40} y={44} fontSize={13} fontWeight={700} className={title}>Main isolate (UI thread)</text>

            <Box x={40} y={70} w={130} h={56} color="#3b82f6" name="Run sync code" sub="build, handlers" nameSize={12} />
            <Box x={200} y={70} w={130} h={56} color="#8b5cf6" name="Microtask queue" sub="drain it completely" nameSize={12} />
            <Box x={200} y={170} w={130} h={56} color="#f59e0b" name="Event queue" sub="take one event" nameSize={12} />
            <line x1={172} y1={98} x2={197} y2={98} strokeWidth={1.5} markerEnd="url(#fi-arrow-loop)" className={arrow} />
            <line x1={265} y1={128} x2={265} y2={167} strokeWidth={1.5} markerEnd="url(#fi-arrow-loop)" className={arrow} />
            <path d="M 198 198 C 105 198, 105 160, 105 129" fill="none" strokeWidth={1.5} markerEnd="url(#fi-arrow-loop)" className={arrow} />
            {label(120, 220, "repeat", "middle", muted, 10.5)}

            <text x={345} y={90} fontSize={10.5} fontFamily={mono} className={muted}>then(),</text>
            <text x={345} y={105} fontSize={10.5} fontFamily={mono} className={muted}>scheduleMicrotask</text>
            <text x={350} y={184} fontSize={10.5} fontFamily={mono} className={muted}>taps, timers, I/O,</text>
            <text x={350} y={199} fontSize={10.5} fontFamily={mono} className={muted}>frame callbacks</text>

            <Box x={530} y={70} w={170} h={70} color="#10b981" name="Worker isolate" sub="own memory, own loop" />
            <line x1={492} y1={110} x2={527} y2={110} strokeWidth={1.5} markerEnd="url(#fi-arrow-loop)" className={arrow} />
            <line x1={527} y1={126} x2={492} y2={126} strokeWidth={1.5} markerEnd="url(#fi-arrow-loop)" className={arrow} />
            {label(615, 164, "messages only:", "middle", muted, 10.5)}
            {label(615, 180, "no shared objects", "middle", muted, 10.5)}
            {label(615, 210, "Isolate.run(heavyWork)", "middle", "fill-emerald-600 dark:fill-emerald-400", 11)}
        </svg>
    );
}

/* Part 3: sealed class + exhaustive switch */
const sealedSubs = [
    { name: "InspectionsLoading", ui: "LoadingList", color: "#3b82f6" },
    { name: "InspectionsLoaded", ui: "InspectionList / EmptyState", color: "#10b981" },
    { name: "InspectionsFailed", ui: "OfflineMessage / ErrorMessage", color: "#ef4444" },
];

export function SealedSwitchDiagram() {
    return (
        <svg viewBox="0 0 720 290" role="img" aria-label="A sealed InspectionsState has three subtypes; an exhaustive switch maps each to a widget, and a missing case is a compile error" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fi-arrow-sealed" />
            <Box x={20} y={105} w={170} h={56} color="#8b5cf6" name="sealed class" sub="InspectionsState" />
            {sealedSubs.map((s, i) => {
                const y = 22 + i * 82;
                return (
                    <g key={s.name}>
                        <line x1={192} y1={133} x2={237} y2={y + 25} strokeWidth={1.3} className={line} />
                        <Box x={240} y={y} w={180} h={50} color={s.color} name={s.name} nameSize={11.5} />
                        <line x1={422} y1={y + 25} x2={487} y2={y + 25} strokeWidth={1.5} markerEnd="url(#fi-arrow-sealed)" className={arrow} />
                        <Box x={490} y={y} w={210} h={50} color="#64748b" name={s.ui} nameSize={11.5} />
                    </g>
                );
            })}
            <text x={455} y={14} textAnchor="middle" fontSize={11} fontFamily={mono} className={muted}>switch</text>
            <rect x={240} y={250} width={460} height={28} rx={8} fill="#ef4444" fillOpacity={0.1} stroke="#ef4444" strokeDasharray="5 4" strokeWidth={1.2} />
            <text x={470} y={268} textAnchor="middle" fontSize={11} className="fill-red-600 dark:fill-red-400">add InspectionsRefreshing → compile error until the switch handles it</text>
        </svg>
    );
}

/* Part 4: frame pipeline */
const stages = [
    { name: "Build", sub: "widgets → elements", color: "#3b82f6" },
    { name: "Layout", sub: "sizes and positions", color: "#8b5cf6" },
    { name: "Paint", sub: "records into layers", color: "#f59e0b" },
    { name: "Composite", sub: "layer tree", color: "#10b981" },
    { name: "Raster", sub: "GPU, raster thread", color: "#ef4444" },
];

export function PaintPipelineDiagram() {
    const w = 118, gap = 26;
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="Each frame goes through build, layout, paint, composite and raster; a RepaintBoundary gives a chart its own layer so only it repaints" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fi-arrow-paint" />
            {stages.map((s, i) => {
                const x = 14 + i * (w + gap);
                return (
                    <g key={s.name}>
                        <Box x={x} y={30} w={w} h={56} color={s.color} name={s.name} sub={s.sub} nameSize={12.5} />
                        {i < stages.length - 1 && <line x1={x + w + 2} y1={58} x2={x + w + gap - 2} y2={58} strokeWidth={1.5} markerEnd="url(#fi-arrow-paint)" className={arrow} />}
                    </g>
                );
            })}
            {label(230, 108, "UI thread (your Dart code)", "middle", muted, 10.5)}
            {label(585, 108, "raster thread", "middle", muted, 10.5)}
            <line x1={14} y1={96} x2={446} y2={96} className={line} strokeWidth={1} />
            <line x1={518} y1={96} x2={706} y2={96} className={line} strokeWidth={1} />

            {/* layers */}
            <text x={20} y={146} fontSize={12.5} fontWeight={700} className={title}>Layers</text>
            <rect x={20} y={158} width={300} height={90} rx={10} fill="#64748b" fillOpacity={0.1} stroke="#64748b" strokeWidth={1.2} />
            {label(170, 178, "screen layer: app bar, list, text", "middle", muted, 10.5)}
            <rect x={60} y={190} width={220} height={48} rx={8} fill="#f59e0b" fillOpacity={0.18} stroke="#f59e0b" strokeWidth={1.4} />
            <path d="M 72 228 C 110 200, 140 222, 170 206 S 240 196, 268 202" fill="none" stroke="#f59e0b" strokeWidth={2} />
            <text x={350} y={196} fontSize={12} fontWeight={700} className={title}>RepaintBoundary</text>
            {label(350, 214, "the chart gets its own layer, so its animation", "start", muted, 11)}
            {label(350, 230, "repaints only that layer, not the whole screen", "start", muted, 11)}
        </svg>
    );
}

/* Part 5: constraints down, sizes up */
export function ConstraintsDiagram() {
    return (
        <svg viewBox="0 0 720 260" role="img" aria-label="A parent passes constraints down to its child, the child returns a size within them, and the parent sets the child's position" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fi-arrow-cons" />
            <Box x={250} y={20} w={220} h={56} color="#3b82f6" name="Parent (Row)" sub="maxWidth: 360" />
            <Box x={250} y={170} w={220} h={56} color="#10b981" name="Child (Text)" sub="picks a size it's allowed" />
            <path d="M 300 78 L 300 166" fill="none" strokeWidth={1.6} markerEnd="url(#fi-arrow-cons)" className={arrow} />
            <path d="M 420 168 L 420 80" fill="none" strokeWidth={1.6} markerEnd="url(#fi-arrow-cons)" className={arrow} />
            <text x={290} y={116} textAnchor="end" fontSize={12} fontWeight={700} className="fill-blue-600 dark:fill-blue-400">1. constraints down</text>
            <text x={290} y={133} textAnchor="end" fontSize={10.5} fontFamily={mono} className={muted}>0 ≤ w ≤ ∞, h = 48</text>
            <text x={430} y={116} fontSize={12} fontWeight={700} className="fill-emerald-600 dark:fill-emerald-400">2. size up</text>
            <text x={430} y={133} fontSize={10.5} fontFamily={mono} className={muted}>Size(520, 48)</text>
            <text x={360} y={250} textAnchor="middle" fontSize={12} fontWeight={700} className={title}>3. parent sets position: Offset(32, 0)</text>

            <rect x={540} y={30} width={160} height={190} rx={12} fill="#ef4444" fillOpacity={0.07} stroke="#ef4444" strokeDasharray="5 4" strokeWidth={1.2} />
            <text x={620} y={56} textAnchor="middle" fontSize={12} fontWeight={700} className="fill-red-600 dark:fill-red-400">Overflow</text>
            {["Row gave the Text", "unbounded width, so", "520 is allowed, but", "only 360 fits on", "screen. Wrap it in", "Expanded."].map((t, i) => <g key={t}>{label(620, 82 + i * 18, t, "middle", muted, 10.5)}</g>)}

            <rect x={20} y={30} width={160} height={190} rx={12} className="fill-gray-50 dark:fill-white/5" />
            <text x={100} y={56} textAnchor="middle" fontSize={12} fontWeight={700} className={title}>Constraint kinds</text>
            <text x={34} y={86} fontSize={11} fontWeight={700} className={title}>tight</text>
            {label(34, 102, "min = max: one size", "start", muted, 10.5)}
            <text x={34} y={132} fontSize={11} fontWeight={700} className={title}>loose</text>
            {label(34, 148, "min = 0: up to max", "start", muted, 10.5)}
            <text x={34} y={178} fontSize={11} fontWeight={700} className={title}>unbounded</text>
            {label(34, 194, "max = infinity", "start", muted, 10.5)}
        </svg>
    );
}

/* Part 6: Theme lookup */
export function ThemeLookupDiagram() {
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="MaterialApp provides a Theme near the root; widgets that call Theme.of find it and register a dependency, so only they rebuild when the theme changes" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fi-arrow-theme" />
            <Box x={40} y={20} w={190} h={46} color="#64748b" name="MaterialApp" nameSize={12.5} />
            <Box x={40} y={90} w={190} h={52} color="#8b5cf6" name="Theme (Inherited)" sub="ThemeData + extensions" nameSize={12.5} />
            <Box x={40} y={166} w={190} h={40} color="#64748b" name="Scaffold" nameSize={12} />
            <line x1={135} y1={68} x2={135} y2={88} className={line} strokeWidth={1.3} />
            <line x1={135} y1={144} x2={135} y2={164} className={line} strokeWidth={1.3} />
            <line x1={135} y1={208} x2={135} y2={222} className={line} strokeWidth={1.3} />
            <line x1={70} y1={222} x2={200} y2={222} className={line} strokeWidth={1.3} />
            {[[20, "StatusIcon", "#10b981"], [130, "Divider", "#64748b"]].map(([x, n, c]) => (
                <g key={n}>
                    <line x1={x + 50} y1={222} x2={x + 50} y2={230} className={line} strokeWidth={1.3} />
                    <Box x={x} y={230} w={100} h={32} color={c} name={n} nameSize={11} />
                </g>
            ))}
            <path d="M 70 228 C 0 200, 0 130, 37 118" fill="none" strokeWidth={1.4} strokeDasharray="4 3" markerEnd="url(#fi-arrow-theme)" className="stroke-emerald-500" />

            <text x={290} y={46} fontSize={13} fontWeight={700} className={title}>Theme.of(context)</text>
            {[
                "1. walks up from the widget's element",
                "2. finds the nearest Theme in constant time",
                "3. registers a dependency on it",
            ].map((t, i) => <g key={t}>{label(290, 72 + i * 20, t, "start", muted, 11.5)}</g>)}
            <text x={290} y={156} fontSize={13} fontWeight={700} className={title}>Switch to dark mode</text>
            {[
                "only widgets that read the theme rebuild:",
                "StatusIcon rebuilds, Divider's subtree is",
                "untouched unless it also reads the theme",
            ].map((t, i) => <g key={t}>{label(290, 182 + i * 20, t, "start", muted, 11.5)}</g>)}
            <text x={600} y={250} textAnchor="middle" fontSize={10.5} fontFamily={mono} className={muted}>MediaQuery, providers: same idea</text>
        </svg>
    );
}

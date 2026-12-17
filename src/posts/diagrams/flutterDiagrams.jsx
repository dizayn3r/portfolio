// Inline SVG diagrams for the Flutter in Production series.
import { font, mono, title, muted, line, arrow, Box, Arrowhead } from "./kit";

const label = (x, y, text, anchor = "middle", cls = muted, size = 10.5) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} className={cls}>{text}</text>
);
const accent = "fill-cyan-600 dark:fill-cyan-400";

/* Part 1: presentation → domain ← data */
const layerCols = [
    { x: 20,  name: "Presentation", color: "#3b82f6", items: ["Pages & widgets", "Blocs / Cubits", "UI states"] },
    { x: 260, name: "Domain",       color: "#10b981", items: ["Entities", "Repository contracts", "Use cases", "plain Dart, no packages"] },
    { x: 500, name: "Data",         color: "#f59e0b", items: ["API client (Dio)", "Local DB (drift)", "JSON models & mappers", "Repository impl"] },
];

export function FlutterLayersDiagram() {
    return (
        <svg viewBox="0 0 720 250" role="img" aria-label="Presentation and data layers both depend on the domain layer, which depends on nothing" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fl-arrow-layers" />
            {layerCols.map((c) => (
                <g key={c.name}>
                    <rect x={c.x} y={30} width={200} height={160} rx={14} fill={c.color} fillOpacity={0.12} stroke={c.color} strokeWidth={1.5} />
                    <text x={c.x + 100} y={58} textAnchor="middle" fontSize={15} fontWeight={700} className={title}>{c.name}</text>
                    {c.items.map((it, i) => (
                        <text key={it} x={c.x + 100} y={88 + i * 24} textAnchor="middle" fontSize={11.5}
                            className={it.startsWith("plain") ? accent : muted} fontStyle={it.startsWith("plain") ? "italic" : undefined}>{it}</text>
                    ))}
                </g>
            ))}
            <line x1={222} y1={110} x2={257} y2={110} strokeWidth={2} markerEnd="url(#fl-arrow-layers)" className={arrow} />
            <line x1={498} y1={110} x2={463} y2={110} strokeWidth={2} markerEnd="url(#fl-arrow-layers)" className={arrow} />
            {label(360, 222, "arrows show dependencies: both outer layers depend on the domain, never the other way", "middle", muted, 11)}
        </svg>
    );
}

/* Part 2: UI → event → Bloc → state → UI, with the repository */
export function BlocFlowDiagram() {
    return (
        <svg viewBox="0 0 720 260" role="img" aria-label="The UI sends events to the Bloc, the Bloc calls the repository and emits states back to the UI" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fl-arrow-bloc" />
            <Box x={30}  y={102} w={150} h={56} color="#3b82f6" name="UI (widgets)" sub="BlocBuilder / Listener" />
            <Box x={300} y={102} w={150} h={56} color="#8b5cf6" name="Bloc" sub="events in, states out" />
            <Box x={560} y={102} w={140} h={56} color="#f59e0b" name="Repository" sub="returns Result<T>" />

            <path d="M 105 100 C 105 30, 375 30, 375 98" fill="none" strokeWidth={1.5} markerEnd="url(#fl-arrow-bloc)" className={arrow} />
            <text x={240} y={36} textAnchor="middle" fontSize={11.5} fontWeight={600} className="fill-blue-600 dark:fill-blue-400">event</text>
            <text x={240} y={52} textAnchor="middle" fontSize={10.5} fontFamily={mono} className={muted}>InspectionsRequested</text>

            <path d="M 375 160 C 375 232, 105 232, 105 162" fill="none" strokeWidth={1.5} markerEnd="url(#fl-arrow-bloc)" className={arrow} />
            <text x={240} y={222} textAnchor="middle" fontSize={11.5} fontWeight={600} className="fill-violet-600 dark:fill-violet-400">state</text>
            <text x={240} y={238} textAnchor="middle" fontSize={10.5} fontFamily={mono} className={muted}>InspectionsLoaded(items)</text>

            <line x1={452} y1={120} x2={556} y2={120} strokeWidth={1.5} markerEnd="url(#fl-arrow-bloc)" className={arrow} />
            <line x1={558} y1={142} x2={454} y2={142} strokeWidth={1.5} markerEnd="url(#fl-arrow-bloc)" className={arrow} />
            {label(505, 113, "getInspections()", "middle", muted, 10)}
            {label(505, 157, "Success / Failure", "middle", muted, 10)}
        </svg>
    );
}

/* Part 3: Dio interceptor pipeline */
const dioSteps = [
    { name: "Repository",       sub: "calls the API",       color: "#f59e0b" },
    { name: "AuthInterceptor",  sub: "adds Bearer token",    color: "#8b5cf6" },
    { name: "RetryInterceptor", sub: "timeouts, GET only",   color: "#6366f1" },
    { name: "LogInterceptor",   sub: "debug builds only",    color: "#3b82f6" },
    { name: "API",              sub: "REST backend",         color: "#10b981" },
];

export function DioPipelineDiagram() {
    const w = 120, gap = 25;
    return (
        <svg viewBox="0 0 720 230" role="img" aria-label="Requests pass from the repository through auth, retry and logging interceptors to the API; a 401 triggers one token refresh and a retry" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fl-arrow-dio" />
            {dioSteps.map((s, i) => {
                const x = 10 + i * (w + gap);
                return (
                    <g key={s.name}>
                        <Box x={x} y={40} w={w} h={58} color={s.color} name={s.name} sub={s.sub} nameSize={12} />
                        {i < dioSteps.length - 1 && (
                            <line x1={x + w + 2} y1={69} x2={x + w + gap - 2} y2={69} strokeWidth={1.5} markerEnd="url(#fl-arrow-dio)" className={arrow} />
                        )}
                    </g>
                );
            })}
            {label(360, 26, "request →", "middle", muted, 11)}
            <path d="M 650 100 C 650 175, 215 175, 215 102" fill="none" strokeWidth={1.5} strokeDasharray="5 4" markerEnd="url(#fl-arrow-dio)" className="stroke-red-400 dark:stroke-red-400" />
            <text x={450} y={168} textAnchor="middle" fontSize={11.5} fontWeight={600} className="fill-red-500 dark:fill-red-400">401 → refresh the token once → retry the request</text>
            <text x={70} y={128} textAnchor="middle" fontSize={10.5} fontFamily={mono} className={accent}>Result&lt;T&gt;</text>
            {label(360, 212, "QueuedInterceptor handles 401s one at a time, so parallel requests share a single refresh", "middle", muted, 11)}
        </svg>
    );
}

/* Part 4: offline-first data flow */
export function OfflineFirstDiagram() {
    return (
        <svg viewBox="0 0 720 250" role="img" aria-label="The UI watches the local database. A sync service fetches from the API into the database, and an outbox queues writes until the device is online" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fl-arrow-off" />
            <Box x={20}  y={40}  w={140} h={58} color="#3b82f6" name="UI" sub="always has data" />
            <Box x={220} y={40}  w={150} h={58} color="#10b981" name="Local database" sub="source of truth" />
            <Box x={430} y={40}  w={130} h={58} color="#8b5cf6" name="Sync service" sub="background" />
            <Box x={610} y={40}  w={95}  h={58} color="#64748b" name="API" sub="when online" />
            <Box x={220} y={160} w={150} h={52} color="#f59e0b" name="Outbox" sub="pending writes" />

            <line x1={218} y1={62} x2={163} y2={62} strokeWidth={1.5} markerEnd="url(#fl-arrow-off)" className={arrow} />
            {label(190, 54, "watch()", "middle", accent, 10)}
            <line x1={428} y1={69} x2={373} y2={69} strokeWidth={1.5} markerEnd="url(#fl-arrow-off)" className={arrow} />
            {label(400, 61, "upsert", "middle", muted, 10)}
            <line x1={562} y1={62} x2={607} y2={62} strokeWidth={1.5} markerEnd="url(#fl-arrow-off)" className={arrow} />
            <line x1={607} y1={80} x2={562} y2={80} strokeWidth={1.5} markerEnd="url(#fl-arrow-off)" className={arrow} />
            {label(585, 114, "fetch / send", "middle", muted, 10)}

            <path d="M 90 100 C 90 185, 150 186, 216 186" fill="none" strokeWidth={1.5} markerEnd="url(#fl-arrow-off)" className={arrow} />
            {label(110, 200, "save + enqueue", "middle", muted, 10)}
            <path d="M 372 186 C 470 186, 495 150, 495 102" fill="none" strokeWidth={1.5} strokeDasharray="5 4" markerEnd="url(#fl-arrow-off)" className={arrow} />
            {label(470, 205, "flush when back online", "start", muted, 10)}
            {label(360, 240, "reads never wait for the network · writes are saved locally first", "middle", muted, 11)}
        </svg>
    );
}

/* Part 5: go_router route tree */
function Node({ x, y, w, h = 42, color, text, sub }) {
    return <Box x={x} y={y} w={w} h={h} color={color} name={text} sub={sub} nameSize={12} />;
}

export function RouterTreeDiagram() {
    const elbow = (x1, y1, x2, y2) => `M ${x1} ${y1} V ${(y1 + y2) / 2} H ${x2} V ${y2}`;
    return (
        <svg viewBox="0 0 720 300" role="img" aria-label="Route tree: GoRouter with an auth redirect has a login route and a stateful shell route with three tabs; inspections has a nested detail route" fontFamily={font} className="w-full h-auto">
            <Node x={225} y={12} w={270} h={48} color="#8b5cf6" text="GoRouter" sub="redirect: auth guard on every navigation" />
            <Node x={40}  y={100} w={160} color="#ef4444" text="/login" />
            <Node x={320} y={100} w={300} color="#3b82f6" text="StatefulShellRoute" sub="bottom navigation, one stack per tab" h={48} />
            <Node x={280} y={190} w={140} color="#10b981" text="/inspections" />
            <Node x={440} y={190} w={110} color="#10b981" text="/vehicles" />
            <Node x={570} y={190} w={110} color="#10b981" text="/profile" />
            <Node x={280} y={254} w={140} h={36} color="#06b6d4" text="/inspections/:id" />

            <g fill="none" strokeWidth={1.5} className={line}>
                <path d={elbow(360, 60, 120, 100)} />
                <path d={elbow(360, 60, 470, 100)} />
                <path d={elbow(470, 148, 350, 190)} />
                <path d={elbow(470, 148, 495, 190)} />
                <path d={elbow(470, 148, 625, 190)} />
                <path d="M 350 232 V 254" />
            </g>
            {label(120, 160, "logged out → here", "middle", "fill-red-500 dark:fill-red-400", 10.5)}
            {label(120, 176, "then back to ?from=", "middle", muted, 10.5)}
            {label(440, 276, "nested: back returns to the list", "start", muted, 10.5)}
        </svg>
    );
}

/* Part 6: testing pyramid */
const pyramid = [
    { name: "Integration", sub: "critical flows on a device", color: "#ef4444" },
    { name: "Golden",      sub: "visual regressions",         color: "#f59e0b" },
    { name: "Widget",      sub: "one screen, mocked bloc",    color: "#3b82f6" },
    { name: "Unit & bloc", sub: "domain, data, blocs",        color: "#10b981" },
];

export function TestingPyramidDiagram() {
    const cx = 260, top = 16, bandH = 56, baseHalf = 240;
    const half = (y) => (baseHalf * (y - top + 90)) / (bandH * 4 + 90);
    return (
        <svg viewBox="0 0 720 260" role="img" aria-label="Testing pyramid: many unit and bloc tests at the base, then widget, golden, and a few integration tests at the top" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fl-arrow-pyr" />
            {pyramid.map((b, i) => {
                const y1 = top + i * bandH, y2 = y1 + bandH - 4;
                const pts = `${cx - half(y1)},${y1} ${cx + half(y1)},${y1} ${cx + half(y2)},${y2} ${cx - half(y2)},${y2}`;
                return (
                    <g key={b.name}>
                        <polygon points={pts} fill={b.color} fillOpacity={0.16} stroke={b.color} strokeWidth={1.5} strokeLinejoin="round" />
                        <text x={cx} y={y1 + 24} textAnchor="middle" fontSize={13} fontWeight={700} className={title}>{b.name}</text>
                        <text x={cx} y={y1 + 40} textAnchor="middle" fontSize={10.5} className={muted}>{b.sub}</text>
                    </g>
                );
            })}
            <line x1={560} y1={225} x2={560} y2={28} strokeWidth={1.5} markerEnd="url(#fl-arrow-pyr)" className={arrow} />
            {label(578, 40, "slower, more realistic,", "start", muted, 11)}
            {label(578, 56, "fewer tests", "start", muted, 11)}
            {label(578, 200, "faster, cheaper,", "start", muted, 11)}
            {label(578, 216, "many tests", "start", muted, 11)}
        </svg>
    );
}

/* Part 7: frame budget */
const frames = [
    { ui: 7, raster: 6 },
    { ui: 8, raster: 7 },
    { ui: 24, raster: 9 },
    { ui: 6, raster: 5 },
    { ui: 9, raster: 21 },
    { ui: 7, raster: 6 },
];

export function FrameBudgetDiagram() {
    const base = 214, scale = 6, budget = 16.7, x0 = 90, slot = 100;
    const budgetY = base - budget * scale;
    return (
        <svg viewBox="0 0 720 260" role="img" aria-label="Frame timings for UI and raster threads; frames over the 16.7 millisecond budget are dropped" fontFamily={font} className="w-full h-auto">
            <line x1={x0 - 20} y1={base} x2={700} y2={base} strokeWidth={1} className={line} />
            <line x1={x0 - 20} y1={budgetY} x2={700} y2={budgetY} strokeWidth={1.5} strokeDasharray="6 4" className="stroke-red-400" />
            <text x={x0 - 26} y={budgetY + 4} textAnchor="end" fontSize={10.5} fontWeight={600} className="fill-red-500 dark:fill-red-400">16.7ms</text>
            <text x={x0 - 26} y={base + 4} textAnchor="end" fontSize={10.5} className={muted}>0ms</text>
            {frames.map((f, i) => {
                const x = x0 + i * slot;
                const over = f.ui > budget || f.raster > budget;
                return (
                    <g key={i}>
                        <rect x={x} y={base - f.ui * scale} width={26} height={f.ui * scale} rx={3} fill="#3b82f6" fillOpacity={f.ui > budget ? 1 : 0.75} />
                        <rect x={x + 30} y={base - f.raster * scale} width={26} height={f.raster * scale} rx={3} fill="#8b5cf6" fillOpacity={f.raster > budget ? 1 : 0.75} />
                        <text x={x + 28} y={base + 18} textAnchor="middle" fontSize={10.5} className={over ? "fill-red-500 dark:fill-red-400" : muted} fontWeight={over ? 700 : 400}>
                            {over ? "dropped" : `frame ${i + 1}`}
                        </text>
                    </g>
                );
            })}
            <rect x={90} y={238} width={12} height={12} rx={2} fill="#3b82f6" />
            {label(108, 248, "UI thread (build, layout, paint)", "start", muted, 11)}
            <rect x={350} y={238} width={12} height={12} rx={2} fill="#8b5cf6" />
            {label(368, 248, "Raster thread (GPU)", "start", muted, 11)}
            {label(x0 + 2 * slot + 28, base - 24 * scale - 8, "heavy build()", "middle", "fill-red-500 dark:fill-red-400", 10.5)}
            {label(x0 + 4 * slot + 58, base - 21 * scale - 8, "blur / clipping", "middle", "fill-red-500 dark:fill-red-400", 10.5)}
        </svg>
    );
}

/* Part 8: release pipeline */
const relSteps = [
    { name: "Pull request",      sub: "every change",              color: "#64748b" },
    { name: "Checks",            sub: "format · analyze · test",   color: "#3b82f6" },
    { name: "Merge to main",     sub: "only when green",           color: "#6366f1" },
    { name: "Build & sign",      sub: "prod flavor, obfuscated",   color: "#8b5cf6" },
    { name: "Testers",           sub: "Play internal · TestFlight", color: "#f59e0b" },
    { name: "Staged rollout",    sub: "5% → 20% → 100%",           color: "#10b981" },
];

export function ReleasePipelineDiagram() {
    const w = 190, h = 58;
    const pos = [
        { x: 20, y: 24 }, { x: 265, y: 24 }, { x: 510, y: 24 },
        { x: 510, y: 140 }, { x: 265, y: 140 }, { x: 20, y: 140 },
    ];
    return (
        <svg viewBox="0 0 720 250" role="img" aria-label="Release pipeline: pull request, checks, merge, build and sign, testers, staged rollout" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="fl-arrow-rel" />
            {relSteps.map((s, i) => (
                <Box key={s.name} x={pos[i].x} y={pos[i].y} w={w} h={h} color={s.color} name={`${i + 1}. ${s.name}`} sub={s.sub} />
            ))}
            <line x1={213} y1={53} x2={262} y2={53} strokeWidth={1.5} markerEnd="url(#fl-arrow-rel)" className={arrow} />
            <line x1={458} y1={53} x2={507} y2={53} strokeWidth={1.5} markerEnd="url(#fl-arrow-rel)" className={arrow} />
            <line x1={605} y1={85} x2={605} y2={137} strokeWidth={1.5} markerEnd="url(#fl-arrow-rel)" className={arrow} />
            <line x1={507} y1={169} x2={458} y2={169} strokeWidth={1.5} markerEnd="url(#fl-arrow-rel)" className={arrow} />
            <line x1={262} y1={169} x2={213} y2={169} strokeWidth={1.5} markerEnd="url(#fl-arrow-rel)" className={arrow} />
            {label(115, 222, "crash rate up? halt the rollout", "middle", "fill-red-500 dark:fill-red-400", 11)}
            {label(470, 222, "automatic on every merge · production is a promotion, not a rebuild", "middle", muted, 11)}
        </svg>
    );
}

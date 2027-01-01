// Inline SVG diagrams for the Flutter Deep Dives series.
import { font, mono, title, muted, line, arrow, Box, Arrowhead } from "./kit";

const label = (x, y, text, anchor = "middle", cls = muted, size = 10.5) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} className={cls}>{text}</text>
);

/* Part 1: which animation tool to pick */
const animRows = [
    { q: "A property changes and should animate?", tool: "Implicit", ex: "AnimatedContainer, AnimatedSwitcher", color: "#10b981" },
    { q: "Needs repeat, reverse, sequence or gestures?", tool: "Explicit", ex: "AnimationController + Transitions", color: "#3b82f6" },
    { q: "A widget moves between screens?", tool: "Hero / page transition", ex: "Hero, animations package", color: "#8b5cf6" },
    { q: "Designer-made illustration?", tool: "Rive / Lottie", ex: "exported from design tools", color: "#f59e0b" },
];

export function AnimationChoiceDiagram() {
    return (
        <svg viewBox="0 0 720 300" role="img" aria-label="Decision list: use implicit animations first, explicit animations for control, Hero for screen transitions, and Rive or Lottie for designer-made animations" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="dd-arrow-anim" />
            {animRows.map((r, i) => {
                const y = 20 + i * 68;
                return (
                    <g key={r.tool}>
                        <rect x={20} y={y} width={330} height={50} rx={10} className="fill-gray-50 dark:fill-white/5" strokeWidth={1} />
                        <rect x={20} y={y} width={330} height={50} rx={10} fill="none" className={line} strokeWidth={1.2} />
                        <text x={36} y={y + 30} fontSize={12.5} className={title}>{r.q}</text>
                        <line x1={355} y1={y + 25} x2={405} y2={y + 25} strokeWidth={1.5} markerEnd="url(#dd-arrow-anim)" className={arrow} />
                        {label(380, y + 18, "yes", "middle", muted, 10)}
                        <Box x={410} y={y} w={290} h={50} color={r.color} name={r.tool} sub={r.ex} />
                        {i < animRows.length - 1 && (
                            <>
                                <line x1={185} y1={y + 52} x2={185} y2={y + 66} strokeWidth={1.5} markerEnd="url(#dd-arrow-anim)" className={arrow} />
                                {label(198, y + 63, "no", "start", muted, 10)}
                            </>
                        )}
                    </g>
                );
            })}
        </svg>
    );
}

/* Part 2: Dart to native */
export function PlatformChannelDiagram() {
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="Dart code talks to Kotlin and Swift through method channels or Pigeon-generated code, and calls C libraries directly through FFI" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="dd-arrow-native" />
            <rect x={20} y={30} width={190} height={200} rx={14} fill="#06b6d4" fillOpacity={0.1} stroke="#06b6d4" strokeWidth={1.5} />
            <text x={115} y={58} textAnchor="middle" fontSize={15} fontWeight={700} className={title}>Dart (your app)</text>
            {["Repository wraps", "every native call", "so widgets and tests", "never touch channels"].map((t, i) => <g key={t}>{label(115, 92 + i * 20, t, "middle", muted, 11.5)}</g>)}

            <Box x={500} y={30} w={200} h={56} color="#10b981" name="Kotlin (Android)" sub="MainActivity / plugin" />
            <Box x={500} y={104} w={200} h={56} color="#f97316" name="Swift (iOS)" sub="AppDelegate / plugin" />
            <Box x={500} y={180} w={200} h={50} color="#64748b" name="C / C++ / Rust library" sub=".so, .a, .dylib" />

            {/* message-based */}
            <rect x={265} y={52} width={180} height={86} rx={10} fill="none" strokeDasharray="5 4" className={line} strokeWidth={1.3} />
            <text x={355} y={74} textAnchor="middle" fontSize={12} fontWeight={700} className="fill-cyan-600 dark:fill-cyan-400">Messages (async)</text>
            <text x={355} y={94} textAnchor="middle" fontSize={11} fontFamily={mono} className={muted}>MethodChannel</text>
            <text x={355} y={110} textAnchor="middle" fontSize={11} fontFamily={mono} className={muted}>EventChannel</text>
            <text x={355} y={126} textAnchor="middle" fontSize={11} fontFamily={mono} className={muted}>Pigeon (typed)</text>
            <line x1={212} y1={95} x2={262} y2={95} strokeWidth={1.5} markerEnd="url(#dd-arrow-native)" className={arrow} />
            <line x1={447} y1={80} x2={497} y2={62} strokeWidth={1.5} markerEnd="url(#dd-arrow-native)" className={arrow} />
            <line x1={447} y1={112} x2={497} y2={130} strokeWidth={1.5} markerEnd="url(#dd-arrow-native)" className={arrow} />

            {/* ffi */}
            <line x1={212} y1={205} x2={497} y2={205} strokeWidth={1.5} markerEnd="url(#dd-arrow-native)" className={arrow} />
            <text x={355} y={196} textAnchor="middle" fontSize={12} fontWeight={700} className="fill-violet-600 dark:fill-violet-400">dart:ffi (direct, sync)</text>
            {label(355, 222, "no message passing; run slow calls in Isolate.run", "middle", muted, 10.5)}
            {label(360, 258, "Check pub.dev first: most common native features already have a maintained plugin.", "middle", muted, 11)}
        </svg>
    );
}

/* Part 3: push notification flow */
export function PushFlowDiagram() {
    const states = [
        { name: "Foreground", sub: "onMessage → show local", color: "#10b981" },
        { name: "Background", sub: "tap → onMessageOpenedApp", color: "#3b82f6" },
        { name: "Terminated", sub: "tap → getInitialMessage", color: "#8b5cf6" },
    ];
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="The backend sends to Firebase Cloud Messaging, which delivers to Android directly and to iOS through APNs; the app handles the message differently in foreground, background and terminated states" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="dd-arrow-push" />
            <Box x={20} y={100} w={130} h={56} color="#64748b" name="Your backend" sub="FCM HTTP v1 API" />
            <Box x={200} y={100} w={120} h={56} color="#f59e0b" name="FCM" sub="Firebase" />
            <Box x={370} y={40} w={110} h={50} color="#10b981" name="Android" sub="direct" />
            <Box x={370} y={166} w={110} h={50} color="#f97316" name="APNs → iOS" sub="Apple push" />
            <line x1={152} y1={128} x2={197} y2={128} strokeWidth={1.5} markerEnd="url(#dd-arrow-push)" className={arrow} />
            <line x1={322} y1={118} x2={367} y2={72} strokeWidth={1.5} markerEnd="url(#dd-arrow-push)" className={arrow} />
            <line x1={322} y1={138} x2={367} y2={184} strokeWidth={1.5} markerEnd="url(#dd-arrow-push)" className={arrow} />
            {label(85, 182, "stores device tokens", "middle", muted, 10.5)}
            {label(85, 198, "per user", "middle", muted, 10.5)}

            <text x={610} y={28} textAnchor="middle" fontSize={12} fontWeight={700} className={title}>Your app's state</text>
            {states.map((s, i) => (
                <Box key={s.name} x={530} y={40 + i * 66} w={170} h={54} color={s.color} name={s.name} sub={s.sub} nameSize={12.5} />
            ))}
            <line x1={482} y1={65} x2={527} y2={128} strokeWidth={1.2} strokeDasharray="4 3" className={arrow} />
            <line x1={482} y1={191} x2={527} y2={128} strokeWidth={1.2} strokeDasharray="4 3" className={arrow} />
            {label(360, 252, "Every tap ends the same way: read data.route and router.go(route).", "middle", muted, 11)}
        </svg>
    );
}

/* Part 4: layers of defence */
const secLayers = [
    { name: "Backend", sub: "validates every request: the only real boundary", color: "#ef4444" },
    { name: "Network", sub: "HTTPS only, public-key pinning with a backup pin", color: "#f59e0b" },
    { name: "Storage", sub: "Keychain / Keystore, encrypted DB, clear on logout", color: "#10b981" },
    { name: "App binary", sub: "no secrets, obfuscation, tamper and root checks", color: "#3b82f6" },
    { name: "Device & user", sub: "biometric unlock, hidden sensitive screens", color: "#8b5cf6" },
];

export function SecurityLayersDiagram() {
    return (
        <svg viewBox="0 0 720 300" role="img" aria-label="Five nested layers of defence: device and user, app binary, storage, network, and the backend at the centre as the only real security boundary" fontFamily={font} className="w-full h-auto">
            {secLayers.map((l, i) => {
                const inset = (secLayers.length - 1 - i) * 34;
                return (
                    <rect key={l.name} x={20 + inset} y={14 + inset * 0.5} width={360 - inset * 2} height={272 - inset} rx={16}
                        fill={l.color} fillOpacity={0.1} stroke={l.color} strokeWidth={1.4} />
                );
            })}
            <text x={200} y={156} textAnchor="middle" fontSize={14} fontWeight={700} className={title}>Backend</text>
            {secLayers.map((l, i) => {
                const y = 40 + i * 52;
                return (
                    <g key={l.name}>
                        <circle cx={420} cy={y} r={6} fill={l.color} />
                        <text x={436} y={y - 2} fontSize={12.5} fontWeight={700} className={title}>{l.name}</text>
                        <text x={436} y={y + 15} fontSize={10.5} className={muted}>{l.sub}</text>
                    </g>
                );
            })}
        </svg>
    );
}

/* Part 5: localization pipeline */
export function L10nPipelineDiagram() {
    return (
        <svg viewBox="0 0 720 240" role="img" aria-label="Translators edit ARB files; flutter gen-l10n generates a typed AppLocalizations class; widgets read text for the current locale" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="dd-arrow-l10n" />
            {[["app_en.arb", "template + placeholders"], ["app_hi.arb", "Hindi"], ["app_ar.arb", "Arabic (RTL)"]].map(([n, s], i) => (
                <Box key={n} x={20} y={30 + i * 64} w={160} h={50} color="#f59e0b" name={n} sub={s} nameSize={12.5} />
            ))}
            <Box x={260} y={92} w={170} h={56} color="#06b6d4" name="flutter gen-l10n" sub="runs on build" />
            <Box x={510} y={40} w={190} h={56} color="#8b5cf6" name="AppLocalizations" sub="typed methods per string" />
            <Box x={510} y={144} w={190} h={56} color="#3b82f6" name="Widgets" sub="l10n.tyresNeedReplacement(3)" />
            {[55, 119, 183].map((y) => (
                <line key={y} x1={182} y1={y} x2={257} y2={120} strokeWidth={1.3} markerEnd="url(#dd-arrow-l10n)" className={arrow} />
            ))}
            <line x1={432} y1={110} x2={507} y2={72} strokeWidth={1.5} markerEnd="url(#dd-arrow-l10n)" className={arrow} />
            <line x1={605} y1={98} x2={605} y2={141} strokeWidth={1.5} markerEnd="url(#dd-arrow-l10n)" className={arrow} />
            {label(596, 124, "device locale", "end", muted, 10)}
            {label(360, 228, "A missing key or wrong placeholder type fails the build, not the user.", "middle", muted, 11)}
        </svg>
    );
}

/* Part 6: breakpoints */
export function BreakpointsDiagram() {
    const sizes = [
        { name: "Compact", range: "< 600", nav: "Bottom navigation bar", color: "#10b981", x: 20, w: 150, panes: 1 },
        { name: "Medium", range: "600–839", nav: "Navigation rail", color: "#3b82f6", x: 200, w: 220, panes: 1 },
        { name: "Expanded", range: "≥ 840", nav: "Extended rail + list / detail", color: "#8b5cf6", x: 450, w: 250, panes: 2 },
    ];
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="Three window sizes: compact under 600 pixels uses a bottom bar, medium uses a navigation rail, expanded uses an extended rail with list and detail side by side" fontFamily={font} className="w-full h-auto">
            {sizes.map((s) => {
                const top = 40, h = 160;
                const railW = s.name === "Compact" ? 0 : s.name === "Medium" ? 32 : 70;
                const bodyX = s.x + railW;
                const bodyW = s.w - railW;
                return (
                    <g key={s.name}>
                        <text x={s.x + s.w / 2} y={22} textAnchor="middle" fontSize={13} fontWeight={700} className={title}>{s.name}</text>
                        <rect x={s.x} y={top} width={s.w} height={h} rx={12} fill={s.color} fillOpacity={0.08} stroke={s.color} strokeWidth={1.5} />
                        {railW > 0 && <rect x={s.x} y={top} width={railW} height={h} rx={12} fill={s.color} fillOpacity={0.22} />}
                        {railW > 0 && [0, 1, 2].map((k) => <circle key={k} cx={s.x + 16} cy={top + 30 + k * 30} r={6} fill={s.color} />)}
                        {s.name === "Compact" && (
                            <>
                                <rect x={s.x} y={top + h - 30} width={s.w} height={30} fill={s.color} fillOpacity={0.22} />
                                {[0, 1, 2].map((k) => <circle key={k} cx={s.x + 30 + k * 45} cy={top + h - 15} r={6} fill={s.color} />)}
                            </>
                        )}
                        {s.panes === 1 ? (
                            [0, 1, 2, 3].map((k) => (
                                <rect key={k} x={bodyX + 12} y={top + 14 + k * 26} width={bodyW - 24} height={16} rx={4} className="fill-gray-200 dark:fill-white/10" />
                            ))
                        ) : (
                            <>
                                {[0, 1, 2, 3].map((k) => (
                                    <rect key={k} x={bodyX + 10} y={top + 14 + k * 26} width={70} height={16} rx={4} className="fill-gray-200 dark:fill-white/10" />
                                ))}
                                <line x1={bodyX + 90} y1={top + 8} x2={bodyX + 90} y2={top + h - 8} className={line} strokeWidth={1} />
                                <rect x={bodyX + 100} y={top + 14} width={bodyW - 112} height={60} rx={6} className="fill-gray-200 dark:fill-white/10" />
                                <rect x={bodyX + 100} y={top + 84} width={bodyW - 112} height={12} rx={4} className="fill-gray-200 dark:fill-white/10" />
                                <rect x={bodyX + 100} y={top + 104} width={(bodyW - 112) * 0.7} height={12} rx={4} className="fill-gray-200 dark:fill-white/10" />
                            </>
                        )}
                        <text x={s.x + s.w / 2} y={top + h + 22} textAnchor="middle" fontSize={11} fontFamily={mono} className={muted}>{`width ${s.range}`}</text>
                        <text x={s.x + s.w / 2} y={top + h + 40} textAnchor="middle" fontSize={11} className={muted}>{s.nav}</text>
                    </g>
                );
            })}
        </svg>
    );
}

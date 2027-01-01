// Inline SVG diagrams for the DSA Patterns series.
import { font, mono, title, muted, line, arrow, Box, Arrowhead } from "./kit";

const label = (x, y, text, anchor = "middle", cls = muted, size = 10.5) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} className={cls}>{text}</text>
);
const cellBg = "fill-gray-100 dark:fill-white/5";
const amber = "#f59e0b";

// A row of array cells; hi is a set of highlighted indexes.
function Cells({ x, y, values, size = 36, hi = new Set(), color = amber, showIndex = false }) {
    return (
        <g>
            {values.map((v, i) => (
                <g key={i}>
                    {hi.has(i)
                        ? <rect x={x + i * size} y={y} width={size - 4} height={size - 4} rx={6} fill={color} fillOpacity={0.22} stroke={color} strokeWidth={1.4} />
                        : <rect x={x + i * size} y={y} width={size - 4} height={size - 4} rx={6} className={cellBg} />}
                    <text x={x + i * size + (size - 4) / 2} y={y + (size - 4) / 2 + 5} textAnchor="middle" fontSize={13} fontFamily={mono} fontWeight={600} className={title}>{v}</text>
                    {showIndex && <text x={x + i * size + (size - 4) / 2} y={y + size + 8} textAnchor="middle" fontSize={9.5} fontFamily={mono} className={muted}>{i}</text>}
                </g>
            ))}
        </g>
    );
}

// A pointer label with a small arrow pointing up at a cell.
function Pointer({ x, y, text, color = "fill-amber-600 dark:fill-amber-400", id }) {
    return (
        <g>
            <line x1={x} y1={y + 16} x2={x} y2={y + 2} strokeWidth={1.4} markerEnd={`url(#${id})`} className={arrow} />
            <text x={x} y={y + 30} textAnchor="middle" fontSize={11} fontWeight={700} className={color}>{text}</text>
        </g>
    );
}

/* Part 1: from clue to pattern */
const clues = [
    ["Sorted array, pairs", "Two pointers / binary search"],
    ["Contiguous subarray or substring", "Sliding window"],
    ["Subarray sum, counts, lookups", "Hash map / prefix sums"],
    ["\"Minimum value that works\"", "Binary search on the answer"],
    ["Next greater / smaller", "Monotonic stack"],
    ["Top K, merge K, running median", "Heap"],
    ["Tree levels / paths", "BFS / DFS"],
    ["Grid, dependencies, groups", "Graph BFS / DFS, topo sort, union find"],
    ["Weighted shortest path", "Dijkstra / Bellman-Ford"],
    ["All combinations / arrangements", "Backtracking"],
    ["Count ways, min/max with choices", "Dynamic programming"],
    ["Ranges, schedules, local best", "Intervals / greedy"],
];

export function PatternPickerDiagram() {
    return (
        <svg viewBox="0 0 720 400" role="img" aria-label="A table mapping problem clues to patterns: sorted pairs to two pointers, contiguous ranges to sliding window, and so on for twelve patterns" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="dsa-arrow-pick" />
            <text x={30} y={22} fontSize={12} fontWeight={700} className={title}>If the problem has…</text>
            <text x={400} y={22} fontSize={12} fontWeight={700} className={title}>…try</text>
            {clues.map(([clue, pattern], i) => {
                const y = 34 + i * 30;
                return (
                    <g key={clue}>
                        <rect x={20} y={y} width={320} height={24} rx={6} className={cellBg} />
                        <text x={32} y={y + 16} fontSize={11.5} className={title}>{clue}</text>
                        <line x1={346} y1={y + 12} x2={388} y2={y + 12} strokeWidth={1.3} markerEnd="url(#dsa-arrow-pick)" className={arrow} />
                        <rect x={392} y={y} width={308} height={24} rx={6} fill={amber} fillOpacity={0.14} stroke={amber} strokeWidth={1.1} />
                        <text x={404} y={y + 16} fontSize={11.5} fontWeight={600} className="fill-amber-700 dark:fill-amber-300">{pattern}</text>
                    </g>
                );
            })}
        </svg>
    );
}

/* Part 2: three shapes of two pointers */
export function TwoPointersDiagram() {
    const id = "dsa-arrow-2p";
    return (
        <svg viewBox="0 0 720 330" role="img" aria-label="Opposite-end pointers on a sorted array, read and write pointers moving the same way, and fast and slow pointers on a linked list" fontFamily={font} className="w-full h-auto">
            <Arrowhead id={id} />
            <text x={20} y={22} fontSize={12.5} fontWeight={700} className={title}>Opposite ends</text>
            <Cells x={20} y={34} values={[1, 3, 4, 6, 8, 11]} hi={new Set([0, 5])} />
            <Pointer x={36} y={68} text="L →" id={id} />
            <Pointer x={216} y={68} text="← R" id={id} />
            {label(250, 56, "sum too small: L++   too big: R−−", "start", muted, 11)}

            <text x={20} y={142} fontSize={12.5} fontWeight={700} className={title}>Same direction (read / write)</text>
            <Cells x={20} y={154} values={[1, 1, 2, 3, 3, 4]} hi={new Set([0, 2])} color="#10b981" />
            <Pointer x={92} y={188} text="write" color="fill-emerald-600 dark:fill-emerald-400" id={id} />
            <Pointer x={164} y={188} text="read" id={id} />
            {label(250, 176, "keep a value → copy it to write, write++", "start", muted, 11)}

            <text x={20} y={262} fontSize={12.5} fontWeight={700} className={title}>Fast and slow</text>
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <g key={i}>
                    <circle cx={40 + i * 70} cy={290} r={15} fill={i === 2 ? "#8b5cf6" : i === 4 ? "#ef4444" : undefined} fillOpacity={0.2} stroke={i === 2 ? "#8b5cf6" : i === 4 ? "#ef4444" : "#94a3b8"} strokeWidth={1.4} />
                    <text x={40 + i * 70} y={295} textAnchor="middle" fontSize={12} fontFamily={mono} className={title}>{i + 1}</text>
                    {i < 5 && <line x1={57 + i * 70} y1={290} x2={93 + i * 70} y2={290} strokeWidth={1.3} markerEnd={`url(#${id})`} className={arrow} />}
                </g>
            ))}
            <path d="M 390 306 C 390 328, 180 328, 180 307" fill="none" strokeWidth={1.3} strokeDasharray="4 3" markerEnd={`url(#${id})`} className={arrow} />
            {label(180, 268, "slow: 1 step", "middle", "fill-violet-600 dark:fill-violet-400", 10.5)}
            {label(320, 268, "fast: 2 steps", "middle", "fill-red-600 dark:fill-red-400", 10.5)}
            {label(470, 286, "a cycle makes them meet;", "start", muted, 11)}
            {label(470, 302, "no cycle: fast hits the end", "start", muted, 11)}
        </svg>
    );
}

/* Part 3: sliding window */
export function SlidingWindowDiagram() {
    const id = "dsa-arrow-sw";
    const s = ["a", "b", "c", "a", "b", "c", "b", "b"];
    return (
        <svg viewBox="0 0 720 250" role="img" aria-label="A window over the string abcabcbb: the right edge adds a character, the left edge moves forward when the window has a repeated character" fontFamily={font} className="w-full h-auto">
            <Arrowhead id={id} />
            {[
                { y: 20, lo: 0, hi: 2, note: "window \"abc\" is valid, length 3" },
                { y: 100, lo: 0, hi: 3, note: "add 'a': repeated, so the window is invalid", bad: true },
                { y: 180, lo: 1, hi: 3, note: "move left past the old 'a': \"bca\" valid again" },
            ].map((r) => (
                <g key={r.y}>
                    <rect x={20 + r.lo * 40 - 4} y={r.y - 4} width={(r.hi - r.lo + 1) * 40 + 4} height={44} rx={10} fill="none" stroke={r.bad ? "#ef4444" : amber} strokeWidth={2} strokeDasharray={r.bad ? "5 4" : undefined} />
                    <Cells x={20} y={r.y} values={s} size={40} hi={new Set(Array.from({ length: r.hi - r.lo + 1 }, (_, k) => r.lo + k))} color={r.bad ? "#ef4444" : amber} />
                    <Pointer x={20 + r.lo * 40 + 18} y={r.y + 38} text="left" id={id} />
                    <Pointer x={20 + r.hi * 40 + 18} y={r.y + 38} text="right" id={id} />
                    {label(360, r.y + 24, r.note, "start", r.bad ? "fill-red-600 dark:fill-red-400" : muted, 11.5)}
                </g>
            ))}
        </svg>
    );
}

/* Part 4: prefix sums */
export function PrefixSumDiagram() {
    const nums = [3, -1, 4, 2, -2, 5];
    const prefix = [0, 3, 2, 6, 8, 6, 11];
    return (
        <svg viewBox="0 0 720 220" role="img" aria-label="nums and its prefix sums; the sum of nums from index 1 to 3 equals prefix 4 minus prefix 1, which is 8 minus 3 equals 5" fontFamily={font} className="w-full h-auto">
            <text x={20} y={46} fontSize={12} fontWeight={700} fontFamily={mono} className={title}>nums</text>
            <Cells x={100} y={24} values={nums} size={44} hi={new Set([1, 2, 3])} showIndex />
            <text x={20} y={136} fontSize={12} fontWeight={700} fontFamily={mono} className={title}>prefix</text>
            <Cells x={78} y={114} values={prefix} size={44} hi={new Set([1, 4])} color="#8b5cf6" showIndex />
            <rect x={400} y={20} width={300} height={70} rx={10} className={cellBg} />
            <text x={416} y={46} fontSize={12} fontWeight={700} className={title}>sum(nums[1..3]) = −1 + 4 + 2 = 5</text>
            <text x={416} y={72} fontSize={12} fontFamily={mono} className="fill-violet-600 dark:fill-violet-400">prefix[4] − prefix[1] = 8 − 3 = 5</text>
            {label(360, 196, "prefix[i] = sum of the first i numbers. Any range sum is one subtraction: O(1) after O(n) setup.", "middle", muted, 11)}
        </svg>
    );
}

/* Part 5: binary search on a condition */
export function BinarySearchDiagram() {
    const id = "dsa-arrow-bs";
    const vals = ["F", "F", "F", "F", "F", "T", "T", "T", "T"];
    return (
        <svg viewBox="0 0 720 220" role="img" aria-label="A row of conditions false false false then true true; binary search narrows lo and hi to the first true" fontFamily={font} className="w-full h-auto">
            <Arrowhead id={id} />
            <text x={20} y={22} fontSize={12} fontWeight={700} className={title}>condition(i) over the search space</text>
            {vals.map((v, i) => (
                <g key={i}>
                    <rect x={20 + i * 52} y={36} width={46} height={40} rx={8} fill={v === "T" ? "#10b981" : "#ef4444"} fillOpacity={0.16} stroke={v === "T" ? "#10b981" : "#ef4444"} strokeWidth={1.2} />
                    <text x={43 + i * 52} y={61} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily={mono} className={title}>{v}</text>
                </g>
            ))}
            <Pointer x={43} y={78} text="lo" id={id} />
            <Pointer x={251} y={78} text="mid" id={id} />
            <Pointer x={459} y={78} text="hi" id={id} />
            {label(495, 56, "← first T is the answer", "start", "fill-emerald-600 dark:fill-emerald-400", 11.5)}
            <rect x={20} y={136} width={330} height={66} rx={10} className={cellBg} />
            <text x={34} y={160} fontSize={12} fontFamily={mono} className={title}>condition(mid) is False</text>
            {label(34, 180, "→ answer is right of mid: lo = mid + 1", "start", muted, 11)}
            <rect x={370} y={136} width={330} height={66} rx={10} className={cellBg} />
            <text x={384} y={160} fontSize={12} fontFamily={mono} className={title}>condition(mid) is True</text>
            {label(384, 180, "→ mid may be the answer: hi = mid", "start", muted, 11)}
        </svg>
    );
}

/* Part 6: monotonic stack */
export function MonotonicStackDiagram() {
    const temps = [73, 74, 75, 71, 69, 72, 76];
    const max = 80;
    return (
        <svg viewBox="0 0 720 260" role="img" aria-label="Daily temperatures as bars; when 72 arrives it pops 69 and 71 from the stack because it is their next warmer day" fontFamily={font} className="w-full h-auto">
            <text x={20} y={22} fontSize={12} fontWeight={700} className={title}>Temperatures (index 5 = 72 arriving)</text>
            {temps.map((t, i) => {
                const h = ((t - 60) / (max - 60)) * 150;
                const popped = i === 3 || i === 4;
                const now = i === 5;
                const color = now ? "#10b981" : popped ? "#ef4444" : "#94a3b8";
                return (
                    <g key={i}>
                        <rect x={30 + i * 50} y={200 - h} width={36} height={h} rx={5} fill={color} fillOpacity={0.25} stroke={color} strokeWidth={1.3} />
                        <text x={48 + i * 50} y={194 - h} textAnchor="middle" fontSize={11} fontFamily={mono} className={title}>{t}</text>
                        <text x={48 + i * 50} y={218} textAnchor="middle" fontSize={10} fontFamily={mono} className={muted}>{i}</text>
                    </g>
                );
            })}
            <text x={410} y={46} fontSize={12} fontWeight={700} className={title}>Stack (bottom → top)</text>
            {[["2: 75", false], ["3: 71", true], ["4: 69", true]].map(([t, pop], k) => (
                <g key={t}>
                    <rect x={410 + k * 92} y={60} width={84} height={34} rx={8} fill={pop ? "#ef4444" : "#94a3b8"} fillOpacity={0.15} stroke={pop ? "#ef4444" : "#94a3b8"} strokeWidth={1.2} />
                    <text x={452 + k * 92} y={82} textAnchor="middle" fontSize={11.5} fontFamily={mono} className={title}>{t}</text>
                </g>
            ))}
            {label(410, 124, "72 > 69 → answer[4] = 5 − 4 = 1, pop", "start", "fill-red-600 dark:fill-red-400", 11)}
            {label(410, 142, "72 > 71 → answer[3] = 5 − 3 = 2, pop", "start", "fill-red-600 dark:fill-red-400", 11)}
            {label(410, 160, "72 < 75 → stop, push 5", "start", "fill-emerald-600 dark:fill-emerald-400", 11)}
            {label(410, 196, "Values in the stack stay decreasing.", "start", muted, 11)}
            {label(410, 212, "Each index is pushed and popped once: O(n).", "start", muted, 11)}
        </svg>
    );
}

/* Part 7: heaps */
export function HeapsDiagram() {
    const nodes = [[150, 50, 1], [90, 110, 3], [210, 110, 2], [60, 170, 7], [120, 170, 4], [180, 170, 9], [240, 170, 5]];
    const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
    return (
        <svg viewBox="0 0 720 240" role="img" aria-label="A min-heap with 1 at the root, and two heaps holding the smaller and larger halves of a stream with the median at their tops" fontFamily={font} className="w-full h-auto">
            <text x={150} y={22} textAnchor="middle" fontSize={12.5} fontWeight={700} className={title}>Min-heap</text>
            {edges.map(([a, b]) => <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className={line} strokeWidth={1.4} />)}
            {nodes.map(([x, y, v], i) => (
                <g key={i}>
                    <circle cx={x} cy={y} r={17} fill={i === 0 ? amber : "#94a3b8"} fillOpacity={i === 0 ? 0.3 : 0.15} stroke={i === 0 ? amber : "#94a3b8"} strokeWidth={1.4} />
                    <text x={x} y={y + 5} textAnchor="middle" fontSize={12.5} fontFamily={mono} fontWeight={600} className={title}>{v}</text>
                </g>
            ))}
            {label(150, 212, "parent ≤ children; min at the top", "middle", muted, 11)}
            {label(150, 228, "peek O(1), push / pop O(log n)", "middle", muted, 11)}

            <text x={520} y={22} textAnchor="middle" fontSize={12.5} fontWeight={700} className={title}>Two heaps: running median</text>
            <rect x={340} y={40} width={170} height={130} rx={12} fill="#3b82f6" fillOpacity={0.1} stroke="#3b82f6" strokeWidth={1.3} />
            <text x={425} y={62} textAnchor="middle" fontSize={11.5} fontWeight={700} className={title}>low: max-heap</text>
            {["5 ← top", "3", "2", "1"].map((t, k) => <g key={t}>{label(425, 88 + k * 20, t, "middle", k === 0 ? "fill-blue-600 dark:fill-blue-400" : muted, 12)}</g>)}
            <rect x={530} y={40} width={170} height={130} rx={12} fill="#10b981" fillOpacity={0.1} stroke="#10b981" strokeWidth={1.3} />
            <text x={615} y={62} textAnchor="middle" fontSize={11.5} fontWeight={700} className={title}>high: min-heap</text>
            {["6 ← top", "8", "9", "12"].map((t, k) => <g key={t}>{label(615, 88 + k * 20, t, "middle", k === 0 ? "fill-emerald-600 dark:fill-emerald-400" : muted, 12)}</g>)}
            {label(520, 196, "every low ≤ every high, sizes differ by at most 1", "middle", muted, 11)}
            <text x={520} y={216} textAnchor="middle" fontSize={12} fontWeight={700} fontFamily={mono} className="fill-amber-600 dark:fill-amber-400">median = (5 + 6) / 2 = 5.5</text>
        </svg>
    );
}

/* Part 8: tree traversals */
export function TreeTraversalDiagram() {
    const nodes = { 1: [130, 40], 2: [70, 100], 3: [190, 100], 4: [40, 160], 5: [100, 160], 6: [160, 160], 7: [220, 160] };
    const edges = [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]];
    const orders = [
        ["BFS (level order)", "1  2 3  4 5 6 7", "#f59e0b"],
        ["Preorder (node, left, right)", "1 2 4 5 3 6 7", "#3b82f6"],
        ["In-order (left, node, right)", "4 2 5 1 6 3 7", "#10b981"],
        ["Postorder (left, right, node)", "4 5 2 6 7 3 1", "#8b5cf6"],
    ];
    return (
        <svg viewBox="0 0 720 220" role="img" aria-label="A seven-node binary tree and its BFS, preorder, in-order and postorder visit sequences" fontFamily={font} className="w-full h-auto">
            {edges.map(([a, b]) => <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} className={line} strokeWidth={1.4} />)}
            {Object.entries(nodes).map(([v, [x, y]]) => (
                <g key={v}>
                    <circle cx={x} cy={y} r={17} fill={amber} fillOpacity={0.18} stroke={amber} strokeWidth={1.4} />
                    <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fontFamily={mono} fontWeight={600} className={title}>{v}</text>
                </g>
            ))}
            {label(130, 205, "levels: [1], [2, 3], [4, 5, 6, 7]", "middle", muted, 11)}
            {orders.map(([name, seq, color], i) => (
                <g key={name}>
                    <circle cx={300} cy={40 + i * 44} r={5} fill={color} />
                    <text x={314} y={44 + i * 44} fontSize={12} fontWeight={700} className={title}>{name}</text>
                    <text x={540} y={44 + i * 44} fontSize={12.5} fontFamily={mono} className={muted}>{seq}</text>
                </g>
            ))}
        </svg>
    );
}

/* Part 9: graph patterns */
export function GraphPatternsDiagram() {
    const panels = [
        { x: 20, y: 20, name: "DFS", sub: "explore, count components", color: "#3b82f6" },
        { x: 370, y: 20, name: "BFS", sub: "fewest steps (unweighted)", color: "#10b981" },
        { x: 20, y: 150, name: "Topological sort", sub: "order with dependencies", color: "#f59e0b" },
        { x: 370, y: 150, name: "Union find", sub: "merge groups, detect cycles", color: "#8b5cf6" },
    ];
    return (
        <svg viewBox="0 0 720 280" role="img" aria-label="Four graph tools: DFS for exploring, BFS for shortest steps, topological sort for dependencies, union find for groups" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="dsa-arrow-graph" />
            {panels.map((p) => (
                <g key={p.name}>
                    <rect x={p.x} y={p.y} width={330} height={110} rx={14} fill={p.color} fillOpacity={0.08} stroke={p.color} strokeWidth={1.3} />
                    <text x={p.x + 16} y={p.y + 28} fontSize={13.5} fontWeight={700} className={title}>{p.name}</text>
                    {label(p.x + 16, p.y + 46, p.sub, "start", muted, 11)}
                </g>
            ))}
            {/* DFS: grid island */}
            {[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => {
                const land = (r < 2 && c < 2) || (r > 1 && c > 2);
                return <rect key={`${r}-${c}`} x={200 + c * 22} y={30 + r * 20} width={19} height={17} rx={3} fill={land ? "#3b82f6" : "#94a3b8"} fillOpacity={land ? 0.5 : 0.15} />;
            }))}
            {label(255, 122, "2 islands", "middle", muted, 10)}
            {/* BFS: rings */}
            {[16, 32, 48].map((r, i) => <circle key={r} cx={620} cy={72} r={r} fill="none" stroke="#10b981" strokeOpacity={0.9 - i * 0.25} strokeWidth={1.4} />)}
            <circle cx={620} cy={72} r={5} fill="#10b981" />
            {/* Topo */}
            {[["A", 180], ["B", 240], ["C", 300]].map(([n, x], i) => (
                <g key={n}>
                    <circle cx={x} cy={220} r={14} fill="#f59e0b" fillOpacity={0.25} stroke="#f59e0b" strokeWidth={1.3} />
                    <text x={x} y={225} textAnchor="middle" fontSize={12} fontWeight={700} className={title}>{n}</text>
                    {i < 2 && <line x1={x + 16} y1={220} x2={x + 42} y2={220} strokeWidth={1.4} markerEnd="url(#dsa-arrow-graph)" className={arrow} />}
                </g>
            ))}
            {label(240, 252, "take courses in order A, B, C", "middle", muted, 10)}
            {/* Union find */}
            {[[560, 210, "1"], [530, 245, "2"], [590, 245, "3"], [660, 225, "4"]].map(([x, y, n]) => (
                <g key={n}>
                    <circle cx={x} cy={y} r={13} fill="#8b5cf6" fillOpacity={0.25} stroke="#8b5cf6" strokeWidth={1.3} />
                    <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} className={title}>{n}</text>
                </g>
            ))}
            <line x1={552} y1={220} x2={537} y2={234} className={line} strokeWidth={1.4} />
            <line x1={568} y1={220} x2={583} y2={234} className={line} strokeWidth={1.4} />
            {label(660, 258, "separate", "middle", muted, 10)}
        </svg>
    );
}

/* Part 10: Dijkstra */
export function DijkstraDiagram() {
    const pos = { A: [70, 130], B: [230, 50], C: [230, 210], D: [400, 130] };
    const edges = [["A", "B", 4], ["A", "C", 1], ["C", "B", 2], ["B", "D", 1], ["C", "D", 5]];
    const dist = { A: 0, B: 3, C: 1, D: 4 };
    return (
        <svg viewBox="0 0 720 260" role="img" aria-label="Weighted graph: from A, C costs 1, B costs 3 through C rather than 4 directly, and D costs 4 through C and B" fontFamily={font} className="w-full h-auto">
            <Arrowhead id="dsa-arrow-dij" />
            {edges.map(([a, b, w]) => {
                const [x1, y1] = pos[a], [x2, y2] = pos[b];
                const used = (a === "A" && b === "C") || (a === "C" && b === "B") || (a === "B" && b === "D");
                const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
                const sx = x1 + (dx / len) * 22, sy = y1 + (dy / len) * 22, ex = x2 - (dx / len) * 24, ey = y2 - (dy / len) * 24;
                return (
                    <g key={a + b}>
                        <line x1={sx} y1={sy} x2={ex} y2={ey} strokeWidth={used ? 2.4 : 1.3} markerEnd="url(#dsa-arrow-dij)" stroke={used ? amber : undefined} className={used ? "" : arrow} />
                        <rect x={(x1 + x2) / 2 - 11} y={(y1 + y2) / 2 - 11} width={22} height={20} rx={5} className="fill-white dark:fill-[#1a1a2e]" />
                        <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fontFamily={mono} className={title}>{w}</text>
                    </g>
                );
            })}
            {Object.entries(pos).map(([n, [x, y]]) => (
                <g key={n}>
                    <circle cx={x} cy={y} r={20} fill={amber} fillOpacity={0.18} stroke={amber} strokeWidth={1.5} />
                    <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} className={title}>{n}</text>
                    <text x={x} y={y + (y > 130 ? 40 : y < 130 ? -28 : 40)} textAnchor="middle" fontSize={11} fontFamily={mono} className="fill-amber-600 dark:fill-amber-400">{`dist ${dist[n]}`}</text>
                </g>
            ))}
            <text x={470} y={50} fontSize={12.5} fontWeight={700} className={title}>Heap pops, cheapest first</text>
            {[["(0, A)", "settle A"], ["(1, C)", "settle C"], ["(3, B)", "via C beats 4 direct"], ["(4, D)", "via B beats 6 via C"]].map(([p, n], i) => (
                <g key={p}>
                    <text x={470} y={80 + i * 26} fontSize={12} fontFamily={mono} className={title}>{p}</text>
                    {label(540, 80 + i * 26, n, "start", muted, 11)}
                </g>
            ))}
            {label(470, 200, "Once popped, a node's distance is final", "start", muted, 11)}
            {label(470, 216, "(needs non-negative weights).", "start", muted, 11)}
        </svg>
    );
}

/* Part 11: backtracking tree for subsets of [1, 2, 3] */
export function BacktrackingDiagram() {
    const nodes = [
        { id: "r", x: 360, y: 34, t: "[ ]" },
        { id: "1", x: 160, y: 104, t: "[1]" }, { id: "2", x: 400, y: 104, t: "[2]" }, { id: "3", x: 600, y: 104, t: "[3]" },
        { id: "12", x: 90, y: 174, t: "[1,2]" }, { id: "13", x: 230, y: 174, t: "[1,3]" }, { id: "23", x: 400, y: 174, t: "[2,3]" },
        { id: "123", x: 90, y: 238, t: "[1,2,3]" },
    ];
    const edges = [["r", "1"], ["r", "2"], ["r", "3"], ["1", "12"], ["1", "13"], ["2", "23"], ["12", "123"]];
    const at = Object.fromEntries(nodes.map((n) => [n.id, n]));
    return (
        <svg viewBox="0 0 720 270" role="img" aria-label="Decision tree for subsets of 1, 2, 3: each node adds a later element; all eight nodes are subsets" fontFamily={font} className="w-full h-auto">
            {edges.map(([a, b]) => (
                <g key={a + b}>
                    <line x1={at[a].x} y1={at[a].y + 14} x2={at[b].x} y2={at[b].y - 14} className={line} strokeWidth={1.4} />
                    <text x={(at[a].x + at[b].x) / 2 + 8} y={(at[a].y + at[b].y) / 2 + 4} fontSize={10.5} fontFamily={mono} className="fill-amber-600 dark:fill-amber-400">{`+${b.slice(-1)}`}</text>
                </g>
            ))}
            {nodes.map((n) => (
                <g key={n.id}>
                    <rect x={n.x - 34} y={n.y - 14} width={68} height={28} rx={8} fill={amber} fillOpacity={0.16} stroke={amber} strokeWidth={1.3} />
                    <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={12} fontFamily={mono} fontWeight={600} className={title}>{n.t}</text>
                </g>
            ))}
            {label(520, 170, "choose → explore → un-choose", "start", title, 12)}
            {label(520, 190, "only add elements after the last one,", "start", muted, 11)}
            {label(520, 206, "so [2,1] is never built twice", "start", muted, 11)}
            {label(520, 232, "8 nodes = 2³ subsets", "start", "fill-amber-600 dark:fill-amber-400", 11.5)}
        </svg>
    );
}

/* Part 12: LCS table */
export function DpTableDiagram() {
    const a = "ACE", b = "ABCDE";
    const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
        dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
    const size = 40, x0 = 90, y0 = 50;
    return (
        <svg viewBox="0 0 720 260" role="img" aria-label="LCS table for ACE and ABCDE; matching letters take the diagonal plus one; the bottom-right cell is 3" fontFamily={font} className="w-full h-auto">
            {["", ...b].map((ch, j) => <text key={`h${j}`} x={x0 + j * size + size / 2} y={y0 - 12} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily={mono} className={title}>{ch}</text>)}
            {["", ...a].map((ch, i) => <text key={`r${i}`} x={x0 - 16} y={y0 + i * size + size / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fontFamily={mono} className={title}>{ch}</text>)}
            {dp.map((row, i) => row.map((v, j) => {
                const match = i > 0 && j > 0 && a[i - 1] === b[j - 1];
                const last = i === a.length && j === b.length;
                return (
                    <g key={`${i}-${j}`}>
                        <rect x={x0 + j * size} y={y0 + i * size} width={size - 3} height={size - 3} rx={6}
                            fill={match || last ? amber : undefined} fillOpacity={last ? 0.4 : 0.2} stroke={match || last ? amber : undefined} strokeWidth={1.2}
                            className={match || last ? "" : cellBg} />
                        <text x={x0 + j * size + (size - 3) / 2} y={y0 + i * size + (size - 3) / 2 + 5} textAnchor="middle" fontSize={13} fontFamily={mono} className={title}>{v}</text>
                    </g>
                );
            }))}
            <text x={440} y={70} fontSize={12.5} fontWeight={700} className={title}>dp[i][j] = LCS of a[:i] and b[:j]</text>
            {label(440, 100, "letters match (highlighted):", "start", muted, 11.5)}
            <text x={456} y={118} fontSize={11.5} fontFamily={mono} className="fill-amber-600 dark:fill-amber-400">dp[i−1][j−1] + 1</text>
            {label(440, 146, "otherwise:", "start", muted, 11.5)}
            <text x={456} y={164} fontSize={11.5} fontFamily={mono} className={title}>max(dp[i−1][j], dp[i][j−1])</text>
            {label(440, 200, "answer: bottom-right = 3 (\"ACE\")", "start", "fill-amber-600 dark:fill-amber-400", 12)}
        </svg>
    );
}

/* Part 13: intervals */
export function IntervalsDiagram() {
    const scale = (t) => 40 + t * 34;
    const input = [[1, 3], [2, 6], [8, 10], [9, 12], [15, 18]];
    const merged = [[1, 6], [8, 12], [15, 18]];
    return (
        <svg viewBox="0 0 720 240" role="img" aria-label="Sorted intervals 1-3, 2-6, 8-10, 9-12, 15-18 merge into 1-6, 8-12 and 15-18" fontFamily={font} className="w-full h-auto">
            <text x={20} y={22} fontSize={12} fontWeight={700} className={title}>Sorted by start</text>
            {input.map(([s, e], i) => (
                <g key={s}>
                    <rect x={scale(s)} y={34 + i * 22} width={scale(e) - scale(s)} height={16} rx={8} fill="#3b82f6" fillOpacity={0.3} stroke="#3b82f6" strokeWidth={1.2} />
                    <text x={scale(e) + 8} y={46 + i * 22} fontSize={10.5} fontFamily={mono} className={muted}>{`[${s}, ${e}]`}</text>
                </g>
            ))}
            <line x1={scale(0)} y1={152} x2={scale(19)} y2={152} className={line} strokeWidth={1.2} />
            {[0, 3, 6, 9, 12, 15, 18].map((t) => <g key={t}>{label(scale(t), 166, String(t), "middle", muted, 10)}</g>)}
            <text x={20} y={194} fontSize={12} fontWeight={700} className={title}>Merged</text>
            {merged.map(([s, e]) => (
                <g key={s}>
                    <rect x={scale(s)} y={204} width={scale(e) - scale(s)} height={18} rx={9} fill={amber} fillOpacity={0.35} stroke={amber} strokeWidth={1.4} />
                    <text x={(scale(s) + scale(e)) / 2} y={217} textAnchor="middle" fontSize={10.5} fontWeight={700} fontFamily={mono} className={title}>{`[${s}, ${e}]`}</text>
                </g>
            ))}
            {label(scale(19) - 30, 60, "start ≤ last end", "end", muted, 11)}
            {label(scale(19) - 30, 76, "→ extend it", "end", muted, 11)}
        </svg>
    );
}

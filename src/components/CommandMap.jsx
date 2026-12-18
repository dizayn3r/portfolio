// The hero map: an isometric board where every station is a section of the site.
// Grid units (x to the lower right, y to the lower left, z up) are projected to screen pixels by p().
const U = 40;
const p = (x, y, z = 0) => [+(540 + (x - y) * 0.866 * U).toFixed(1), +(330 + (x + y) * 0.5 * U - z * U).toFixed(1)];
const pts = (...list) => list.map((q) => q.join(",")).join(" ");

// A block with its near corner sides visible. [x, y, z] is the far corner of the base; w, d and h its size.
function Block({ at: [x, y, z = 0], size: [w, d, h], lit }) {
    const t = z + h;
    const stroke = lit ? "var(--signal)" : "var(--line)";
    return (
        <g stroke={stroke} strokeWidth="1" strokeLinejoin="round" className="transition-[stroke] duration-300 group-hover:stroke-[var(--signal)] group-focus-visible:stroke-[var(--signal)]">
            <polygon points={pts(p(x, y + d, t), p(x + w, y + d, t), p(x + w, y + d, z), p(x, y + d, z))} fill="var(--iso-left)" />
            <polygon points={pts(p(x + w, y, t), p(x + w, y + d, t), p(x + w, y + d, z), p(x + w, y, z))} fill="var(--iso-right)" />
            <polygon points={pts(p(x, y, t), p(x + w, y, t), p(x + w, y + d, t), p(x, y + d, t))} fill={lit ? "var(--signal)" : "var(--iso-top)"} />
        </g>
    );
}

// Blocks are listed back to front.
const stations = [
    { id: "work", label: "Work", at: [-7, -5], blocks: [[[-1.4, -1.4], [0.8, 0.8, 2.6]], [[-0.3, -1.4], [0.8, 0.8, 1.7]], [[-1.4, -0.3], [0.8, 0.8, 1.3]], [[-0.3, -0.3], [0.8, 0.8, 3.1]], [[0.8, -0.3], [0.8, 0.8, 1.1]]], lit: 3 },
    { id: "architecture", label: "Architecture", at: [2, -8], blocks: [[[-1.1, -1.1, 0], [2.2, 2.2, 0.3]], [[-0.9, -0.9, 0.7], [1.8, 1.8, 0.3]], [[-0.7, -0.7, 1.4], [1.4, 1.4, 0.3]]], lit: 2 },
    { id: "stack", label: "Stack", at: [8, -3], blocks: [[[-1.1, -1.1], [1, 1, 0.6]], [[0.1, -1.1], [1, 1, 1.5]], [[-1.1, 0.1], [1, 1, 1.1]], [[0.1, 0.1], [1, 1, 0.4]]], lit: 1 },
    { id: "leadership", label: "Leadership", at: [-8, 1], blocks: [[[-1.5, -0.3], [0.6, 0.6, 0.6]], [[-0.3, -1.5], [0.6, 0.6, 0.6]], [[-0.5, -0.5], [1, 1, 2.2]], [[0.9, -0.3], [0.6, 0.6, 0.6]], [[-0.3, 0.9], [0.6, 0.6, 0.6]]], lit: 2 },
    { id: "journey", label: "Journey", at: [-3, 8], blocks: [[[-1.6, -0.6], [0.8, 1.2, 0.4]], [[-0.8, -0.6], [0.8, 1.2, 0.9]], [[0, -0.6], [0.8, 1.2, 1.4]], [[0.8, -0.6], [0.8, 1.2, 1.9]]], lit: 3 },
    { id: "blog", label: "Writing", at: [4, 7], blocks: [[[-1.1, -0.8, 0], [2.2, 1.6, 0.22]], [[-1, -0.7, 0.3], [2.1, 1.5, 0.22]], [[-1.1, -0.6, 0.6], [2, 1.4, 0.22]]], lit: 2 },
    { id: "contact", label: "Contact", at: [8, 3], blocks: [[[-0.9, -0.9], [1.8, 1.8, 0.3]], [[-0.15, -0.15, 0.3], [0.3, 0.3, 2]], [[-0.4, -0.4, 2.3], [0.8, 0.8, 0.25]]], lit: 2 },
];

// Wires leave the core along one axis and turn once.
const wire = ([x, y]) => `M${p(0, 0)} L${p(Math.abs(x) > Math.abs(y) ? x : 0, Math.abs(x) > Math.abs(y) ? 0 : y)} L${p(x, y)}`;

const dots = [];
for (let x = -12; x <= 12; x += 2) for (let y = -12; y <= 12; y += 2) if (Math.abs(x - y) < 15 && Math.abs(x + y) < 16) dots.push(p(x, y));

export default function CommandMap({ className }) {
    return (
        <svg viewBox="60 -95 980 730" className={className} role="group" aria-label="Map of this site">
            <g fill="var(--faint)" opacity="0.35">
                {dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" />)}
            </g>

            <g fill="none">
                {stations.map((s, i) => (
                    <g key={s.id}>
                        <path d={wire(s.at)} stroke="var(--signal)" strokeOpacity="0.3" strokeWidth="1.5" />
                        <path d={wire(s.at)} stroke="var(--signal)" strokeWidth="2.5" className="wire-flow" style={{ animationDelay: `${i * -0.7}s` }} />
                    </g>
                ))}
            </g>

            <Block at={[-1.4, -1.4]} size={[2.8, 2.8, 0.3]} />
            <Block at={[-0.95, -0.95, 0.3]} size={[1.9, 1.9, 0.3]} />
            <Block at={[-0.5, -0.5, 0.6]} size={[1, 1, 0.25]} lit />

            {stations.map((s) => {
                const [lx, ly] = p(s.at[0], s.at[1]);
                const half = s.label.length * 5.6 + 12;
                return (
                    <a key={s.id} href={`#${s.id}`} className="group outline-none" aria-label={`Go to ${s.label}`}>
                        <rect x={lx - 85} y={ly - 115} width="170" height="185" fill="transparent" />
                        <g className="transition-transform duration-300 ease-out group-hover:-translate-y-2 group-focus-visible:-translate-y-2">
                            {s.blocks.map(([b, size], i) => (
                                <Block key={i} at={[s.at[0] + b[0], s.at[1] + b[1], b[2]]} size={size} lit={i === s.lit} />
                            ))}
                        </g>
                        <path
                            d={`M${lx - half + 6} ${ly + 42}h-6v22h6M${lx + half - 6} ${ly + 42}h6v22h-6`}
                            fill="none" stroke="var(--signal)" strokeWidth="1.5"
                            className="opacity-40 transition-opacity max-lg:hidden group-hover:opacity-100 group-focus-visible:opacity-100"
                        />
                        <text x={lx} y={ly + 60} textAnchor="middle" className="fill-ink font-mono text-[30px] lg:text-[18px] transition-colors group-hover:fill-signal group-focus-visible:fill-signal">
                            {s.label}
                        </text>
                    </a>
                );
            })}
        </svg>
    );
}

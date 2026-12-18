import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

// Desktop draws columns left to right; phones swap columns and rows so the diagram reads top to bottom.
const layouts = {
    wide: { cw: 196, rh: 118, w: 166, h: 64, label: 14.5, sub: 11.5 },
    tall: { cw: 122, rh: 92, w: 114, h: 56, label: 11.5, sub: 9.5 },
};

function Canvas({ system, active, seen, onSelect, tall, className }) {
    const L = tall ? layouts.tall : layouts.wide;
    const entries = Object.entries(system.nodes);
    const place = (n) => (tall ? { c: n.r, r: n.c } : n);
    const cols = Math.max(...entries.map(([, n]) => place(n).c)) + 1;
    const rows = Math.max(...entries.map(([, n]) => place(n).r)) + 1;
    const W = cols * L.cw;
    const H = rows * L.rh;
    const center = (n) => { const q = place(n); return [q.c * L.cw + L.cw / 2, q.r * L.rh + L.rh / 2]; };

    const edge = ([a, b]) => {
        const [x1, y1] = center(system.nodes[a]);
        const [x2, y2] = center(system.nodes[b]);
        const sx = Math.sign(x2 - x1), sy = Math.sign(y2 - y1);
        if (!sx) return `M${x1} ${y1 + sy * L.h / 2}V${y2 - sy * L.h / 2}`;
        if (!sy) return `M${x1 + sx * L.w / 2} ${y1}H${x2 - sx * L.w / 2}`;
        // Turn in the gap between boxes.
        if (tall) { const mid = (y1 + y2) / 2; return `M${x1} ${y1 + sy * L.h / 2}V${mid}H${x2}V${y2 - sy * L.h / 2}`; }
        const mid = (x1 + x2) / 2;
        return `M${x1 + sx * L.w / 2} ${y1}H${mid}V${y2}H${x2 - sx * L.w / 2}`;
    };

    return (
        <svg viewBox={`0 0 ${W} ${H}`} className={`h-auto w-full ${className}`} role="group" aria-label={`${system.name} diagram`}>
            {system.edges.map(([a, b]) => {
                const lit = a === active || b === active;
                return (
                    <path
                        key={a + b} d={edge([a, b])} fill="none" strokeWidth={lit ? 2 : 1.25}
                        stroke={lit || (seen.has(a) && seen.has(b)) ? "var(--signal)" : "var(--faint)"}
                        strokeOpacity={lit ? 1 : 0.45} className={lit ? "edge-flow" : ""}
                    />
                );
            })}
            {entries.map(([id, n]) => {
                const [x, y] = center(n);
                const on = id === active;
                return (
                    <g
                        key={id} role="button" tabIndex={0} aria-pressed={on} aria-label={`${n.label}, ${n.sub}`} className="group cursor-pointer outline-none"
                        onClick={() => onSelect(id)}
                        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(id); } }}
                    >
                        <rect
                            x={x - L.w / 2} y={y - L.h / 2} width={L.w} height={L.h} strokeWidth="1.25"
                            className={`transition-colors duration-300 group-hover:stroke-signal group-focus-visible:stroke-signal group-focus-visible:[stroke-width:3] ${on ? "fill-signal stroke-signal" : "fill-panel stroke-line"}`}
                        />
                        <text x={x} y={y - 3} textAnchor="middle" fontSize={L.label} className={`font-medium ${on ? "fill-on-signal" : "fill-ink"}`}>{n.label}</text>
                        <text x={x} y={y + L.sub + 4} textAnchor="middle" fontSize={L.sub} className={`font-mono ${on ? "fill-on-signal" : "fill-mute"}`}>{n.sub}</text>
                    </g>
                );
            })}
        </svg>
    );
}

// A diagram you can click through, or play from start to finish.
export default function SystemDiagram({ system, footer }) {
    const [i, setI] = useState(0);
    const [playing, setPlaying] = useState(false);
    const timer = useRef(null);
    const last = system.path.length - 1;

    useEffect(() => {
        if (!playing) return;
        timer.current = setTimeout(() => (i < last ? setI(i + 1) : setPlaying(false)), 2600);
        return () => clearTimeout(timer.current);
    }, [playing, i, last]);

    const go = (n) => { setPlaying(false); setI(n); };
    const active = system.path[i];
    const node = system.nodes[active];
    const shared = { system, active, seen: new Set(system.path.slice(0, i + 1)), onSelect: (id) => go(system.path.indexOf(id)) };

    return (
        <div className="border border-line bg-bg">
            <div className="grid-field p-3 sm:p-6 lg:p-8">
                <Canvas {...shared} className="max-sm:hidden" />
                <Canvas {...shared} tall className="mx-auto max-w-sm sm:hidden" />
            </div>
            <div className="grid items-start gap-6 border-t border-line bg-panel p-5 sm:p-7 md:grid-cols-[1fr_auto]">
                <div aria-live="polite" className="min-h-28 sm:min-h-24">
                    <p className="font-mono text-sm text-signal">{node.label} <span className="text-faint">step {i + 1} of {last + 1}</span></p>
                    <p className="mt-2 max-w-[64ch] text-lg leading-relaxed">{node.info}</p>
                </div>
                <div className="flex gap-2">
                    <button className="btn px-3.5" onClick={() => go(i ? i - 1 : last)} aria-label="Previous step"><ArrowLeft size={16} /></button>
                    <button className="btn px-3.5" onClick={() => go(i < last ? i + 1 : 0)} aria-label="Next step"><ArrowRight size={16} /></button>
                    <button className="btn" onClick={() => { if (!playing && i === last) setI(0); setPlaying(!playing); }}>
                        {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}{playing ? "Pause" : "Trace it"}
                    </button>
                </div>
                {footer}
            </div>
        </div>
    );
}

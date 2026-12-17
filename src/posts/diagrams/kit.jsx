// Shared building blocks for the blog's inline SVG diagrams.
// Text and outlines use Tailwind classes so they follow the site's light/dark theme.

export const font = "Inter, system-ui, -apple-system, sans-serif";
export const mono = "ui-monospace, Menlo, monospace";
export const title = "fill-gray-900 dark:fill-white";
export const muted = "fill-gray-500 dark:fill-gray-400";
export const line = "stroke-gray-300 dark:stroke-white/20";
export const arrow = "stroke-gray-400 dark:stroke-gray-500";

export function Box({ x, y, w, h, color, name, sub, nameSize = 13 }) {
    return (
        <g>
            <rect x={x} y={y} width={w} height={h} rx={10} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={1.5} />
            <text x={x + w / 2} y={sub ? y + h / 2 - 3 : y + h / 2 + 4.5} textAnchor="middle" fontSize={nameSize} fontWeight={700} className={title}>{name}</text>
            {sub && <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fontSize={10.5} className={muted}>{sub}</text>}
        </g>
    );
}

export function Arrowhead({ id }) {
    return (
        <defs>
            <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0L10 5L0 10z" className="fill-gray-400 dark:fill-gray-500" />
            </marker>
        </defs>
    );
}

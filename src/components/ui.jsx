import { motion as Motion } from "framer-motion";

// Fades content in once, the first time it scrolls into view.
export function Reveal({ children, className, delay = 0 }) {
    return (
        <Motion.div
            className={className}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}
        >
            {children}
        </Motion.div>
    );
}

export function Section({ id, className = "", children }) {
    return (
        <section id={id} aria-labelledby={`${id}-title`} className={`py-20 sm:py-28 lg:py-36 ${className}`}>
            <div className="wrap">{children}</div>
        </section>
    );
}

export function SectionTitle({ id, title, children, className = "" }) {
    return (
        <Reveal className={className}>
            <h2 id={`${id}-title`} className="display text-[clamp(2.25rem,5.4vw,4.75rem)] max-w-[18ch]">{title}</h2>
            {children && <p className="mt-6 max-w-[58ch] text-base sm:text-lg leading-relaxed text-mute">{children}</p>}
        </Reveal>
    );
}

// Four corner marks, used around whatever is currently selected.
export function Corners() {
    const base = "pointer-events-none absolute size-2.5 border-signal";
    return (
        <span aria-hidden="true">
            <span className={`${base} -left-px -top-px border-l border-t`} />
            <span className={`${base} -right-px -top-px border-r border-t`} />
            <span className={`${base} -left-px -bottom-px border-l border-b`} />
            <span className={`${base} -right-px -bottom-px border-r border-b`} />
        </span>
    );
}

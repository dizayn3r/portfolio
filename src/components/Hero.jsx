import { useEffect, useRef, useState } from "react";
import { ArrowDown, Download } from "lucide-react";
import CommandMap from "./CommandMap";
import { metrics, profile } from "../data/profile";

const clock = () => new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" });

function LocalTime() {
    const [time, setTime] = useState(clock);
    useEffect(() => {
        const id = setInterval(() => setTime(clock()), 10_000);
        return () => clearInterval(id);
    }, []);
    return <span className="tabular-nums">{time} IST</span>;
}

export default function Hero() {
    const cross = useRef(null);

    // Crosshair that follows a mouse over the map. Touch and keyboard users never see it.
    const onMove = (e) => {
        if (e.pointerType !== "mouse" || !cross.current) return;
        const box = e.currentTarget.getBoundingClientRect();
        cross.current.style.setProperty("--x", `${e.clientX - box.left}px`);
        cross.current.style.setProperty("--y", `${e.clientY - box.top}px`);
        cross.current.style.opacity = 1;
    };

    return (
        <section
            id="top"
            aria-labelledby="hero-title"
            onPointerMove={onMove}
            onPointerLeave={() => { if (cross.current) cross.current.style.opacity = 0; }}
            className="relative isolate flex min-h-svh flex-col overflow-hidden border-b border-line pt-16"
        >
            <div className="grid-field absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_65%_45%,black,transparent_75%)]" />
            <div ref={cross} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden opacity-0 transition-opacity duration-300 lg:block">
                <span className="absolute inset-y-0 left-0 w-px bg-signal/25" style={{ transform: "translateX(var(--x, 0))" }} />
                <span className="absolute inset-x-0 top-0 h-px bg-signal/25" style={{ transform: "translateY(var(--y, 0))" }} />
            </div>

            <div className="wrap relative grid flex-1 items-center lg:grid-cols-12">
                <div className="relative z-10 pt-10 lg:col-span-6 lg:py-12">
                    <p className="rise mb-7 font-mono text-sm leading-relaxed text-signal">
                        {profile.name}, Tech Lead
                        <span className="block text-faint">Mobile engineering, full-stack development, engineering leadership</span>
                    </p>
                    <h1 id="hero-title" className="rise display text-[clamp(2.6rem,5vw,5.25rem)]">
                        <span className="block">Building Products.</span>
                        <span className="block">Leading Engineers.</span>
                        <span className="block text-signal">Engineering for&nbsp;Scale.</span>
                    </h1>
                    <p className="rise mt-7 max-w-[48ch] text-base leading-relaxed text-mute sm:text-lg">
                        I turn complex engineering challenges into reliable products, lead high-performing teams, and deliver solutions from architecture to production.
                    </p>
                    <div className="rise mt-9 flex flex-wrap gap-3">
                        <a href="#work" className="btn btn-primary">Explore My Work <ArrowDown size={15} aria-hidden="true" /></a>
                        <a href="#contact" className="btn">Let's Connect</a>
                        <a href={profile.resume} download className="btn">Download Resume <Download size={15} aria-hidden="true" /></a>
                    </div>
                </div>

                <div className="-mx-3 mt-6 lg:absolute lg:inset-y-0 lg:-right-8 lg:left-[45%] lg:mx-0 lg:mt-0 lg:flex lg:items-center">
                    <CommandMap className="h-auto w-full" />
                </div>
            </div>

            <div className="relative z-10 border-t border-line bg-bg/80 backdrop-blur-sm">
                <div className="wrap grid grid-cols-3 lg:grid-cols-[repeat(3,auto)_1fr]">
                    {metrics.map((metric, i) => (
                        <div key={metric.label} className={`py-5 lg:pr-10 ${i ? "border-l border-line pl-4 lg:pl-10" : ""}`}>
                            <p className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{metric.value}</p>
                            <p className="mt-1 font-mono text-xs text-mute">{metric.label}</p>
                        </div>
                    ))}
                    <div className="col-span-3 flex flex-col justify-center gap-1 border-t border-line py-4 font-mono text-xs leading-relaxed text-mute lg:col-span-1 lg:items-end lg:border-t-0 lg:text-right">
                        <span>Flutter, Dart, BLoC, Node.js, Django, AWS</span>
                        <span className="text-faint">{profile.location}, <LocalTime /></span>
                    </div>
                </div>
            </div>
        </section>
    );
}

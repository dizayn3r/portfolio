import { useEffect, useState } from "react";
import { motion as Motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronRight, Clock } from "lucide-react";
import { getSeries, seriesMeta } from "../posts";

const eyebrowFor = (series) => seriesMeta[series]?.eyebrow ?? "text-signal";

// Short title for series lists: "Design Systems, Part 2: Design Tokens (…)" → "Design Tokens (…)".
const shortTitle = (p) => p.title.replace(/^.*?Part \d+:\s*/, "");

function SeriesNav({ post }) {
    const parts = getSeries(post.series);
    if (parts.length < 2) return null;
    const i = parts.findIndex((p) => p.slug === post.slug);
    const prev = parts[i - 1];
    const next = parts[i + 1];

    return (
        <div className="mt-12 space-y-6">
            {(prev || next) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {prev ? (
                        <a href={`#/blog/${prev.slug}`} className="group rounded-none border border-line hover:border-signal p-4 transition-colors">
                            <span className="flex items-center gap-1 text-[11px] font-semibold text-faint mb-1"><ArrowLeft size={12} /> Part {prev.part}</span>
                            <span className="text-sm font-semibold text-ink group-hover:text-signal">{shortTitle(prev)}</span>
                        </a>
                    ) : <span className="hidden sm:block" />}
                    {next && (
                        <a href={`#/blog/${next.slug}`} className="group rounded-none border border-line hover:border-signal p-4 text-right transition-colors">
                            <span className="flex items-center justify-end gap-1 text-[11px] font-semibold text-faint mb-1">Part {next.part} <ArrowRight size={12} /></span>
                            <span className="text-sm font-semibold text-ink group-hover:text-signal">{shortTitle(next)}</span>
                        </a>
                    )}
                </div>
            )}

            <nav aria-label={`${post.series} series`} className="rounded-none bg-panel border border-line p-5">
                <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${eyebrowFor(post.series)}`}>
                    {post.series} series
                </p>
                <ol className="space-y-1.5">
                    {parts.map((p) => (
                        <li key={p.slug} className="text-sm">
                            {p.slug === post.slug ? (
                                <span className="font-semibold text-ink" aria-current="page">
                                    {p.part}. {shortTitle(p)} <span className="text-xs font-normal text-faint">(you're here)</span>
                                </span>
                            ) : (
                                <a href={`#/blog/${p.slug}`} className="text-mute hover:text-signal">
                                    {p.part}. {shortTitle(p)}
                                </a>
                            )}
                        </li>
                    ))}
                </ol>
            </nav>
        </div>
    );
}

function ListItem({ item }) {
    const [lead, rest] = item;
    return (
        <li className="leading-relaxed">
            {lead && <strong className="font-semibold text-ink">{lead}</strong>}
            {lead && rest && (rest.startsWith("(") ? " " : ": ")}
            {rest}
        </li>
    );
}

function CodeBlock({ lang, code, className = "" }) {
    return (
        <div className={`${className} rounded-none overflow-hidden border border-line`}>
            <div className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-faint bg-raised border-b border-line">
                {lang}
            </div>
            <pre className="p-4 overflow-x-auto text-xs leading-relaxed bg-gray-900 text-gray-100">
                <code>{code}</code>
            </pre>
        </div>
    );
}

// Steps joined by arrows: a column on phones, a row on larger screens. Each step is [title, detail].
function Flow({ steps, caption }) {
    return (
        <figure className="my-8">
            <ol className="flex flex-col sm:flex-row sm:items-stretch gap-2 rounded-none border border-line bg-panel p-4 sm:p-5">
                {steps.map(([title, detail], i) => (
                    <li key={i} className="flex flex-col sm:flex-row items-center gap-2 sm:flex-1 sm:min-w-0">
                        <div className="w-full sm:flex-1 sm:min-w-0 self-stretch flex flex-col justify-center rounded-none border border-line bg-raised px-2.5 py-3 text-center">
                            <span className="text-sm sm:text-xs font-semibold text-ink break-words">{title}</span>
                            {detail && <span className="mt-1 text-xs sm:text-[11px] leading-snug text-mute break-words">{detail}</span>}
                        </div>
                        {i < steps.length - 1 && <ArrowRight size={14} aria-hidden="true" className="shrink-0 rotate-90 sm:rotate-0 text-faint" />}
                    </li>
                ))}
            </ol>
            <figcaption className="mt-3 text-center text-xs text-mute">{caption}</figcaption>
        </figure>
    );
}

const difficultyColor = {
    Easy: "text-emerald-600 dark:text-emerald-400",
    Medium: "text-amber-600 dark:text-amber-400",
    Hard: "text-red-600 dark:text-red-400",
};

// LeetCode problems that need a paid account to open.
const premium = new Set(["253", "269", "286", "1135"]);

// Practice list: each row is ["number. title", difficulty, key idea, LeetCode slug if it isn't just the title].
function ProblemList({ rows, problems, solutions }) {
    return (
        <div className="mb-6">
            <p className="text-xs text-faint mb-3">Select a problem to see its description, an example and the solution. LeetCode supplies the ListNode, TreeNode and Node classes.</p>
            <div className="rounded-none border border-line divide-y divide-line overflow-hidden">
                {rows.map(([name, difficulty, idea, slug]) => {
                    const [number, title] = name.split(/\. (.*)/);
                    const { text, input, output } = problems[number];
                    const { time, space, code } = solutions[number];
                    const path = slug ?? title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
                    return (
                        <details key={name} className="group">
                            <summary className="flex items-start gap-3 px-4 py-3 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-raised ">
                                <ChevronRight size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-faint transition-transform group-open:rotate-90" />
                                <span className="flex-1 min-w-0">
                                    <span className="block text-sm font-medium text-ink">{name}</span>
                                    <span className="block text-xs text-mute mt-0.5">{idea}</span>
                                </span>
                                <span className={`text-xs font-semibold mt-0.5 ${difficultyColor[difficulty]}`}>{difficulty}</span>
                            </summary>
                            <div className="px-4 pb-4">
                                <p className="text-sm leading-relaxed text-mute mb-3">{text}</p>
                                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 mb-4 rounded-lg bg-raised px-3 py-2.5 text-xs leading-relaxed">
                                    <dt className="text-mute">Input</dt>
                                    <dd className="font-mono text-ink min-w-0 break-words">{input}</dd>
                                    <dt className="text-mute">Output</dt>
                                    <dd className="font-mono text-ink min-w-0 break-words">{output}</dd>
                                </dl>
                                <CodeBlock lang="python" code={code} />
                                <p className="mt-2.5 text-xs text-mute flex flex-wrap gap-x-4 gap-y-1">
                                    <span>Time: {time}</span>
                                    <span>Space: {space}</span>
                                    <a href={`https://leetcode.com/problems/${path}/`} target="_blank" rel="noopener noreferrer" className="font-medium text-signal underline underline-offset-2">
                                        Open on LeetCode{premium.has(number) ? " (Premium)" : ""}
                                    </a>
                                </p>
                            </div>
                        </details>
                    );
                })}
            </div>
        </div>
    );
}

function Block({ block }) {
    switch (block.type) {
        case "h2":
            return <h2 className="text-xl sm:text-2xl font-bold text-ink mt-10 mb-4">{block.text}</h2>;
        case "p":
            return (
                <p className="leading-relaxed mb-5">
                    {block.text}
                    {block.link && (
                        <>
                            {" "}
                            <a
                                href={block.link.href}
                                {...(block.link.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                                className="font-medium text-signal underline underline-offset-2 hover:text-ink"
                            >
                                {block.link.label}
                            </a>
                        </>
                    )}
                </p>
            );
        case "ul":
            return <ul className="list-disc pl-6 space-y-2 mb-5">{block.items.map((it, i) => <ListItem key={i} item={it} />)}</ul>;
        case "ol":
            return <ol className="list-decimal pl-6 space-y-2 mb-5">{block.items.map((it, i) => <ListItem key={i} item={it} />)}</ol>;
        case "code":
            return <CodeBlock lang={block.lang} code={block.code} className="mb-5" />;
        case "flow":
            return <Flow steps={block.steps} caption={block.caption} />;
        case "problems":
            return <ProblemList rows={block.rows} problems={block.problems} solutions={block.solutions} />;
        case "table":
            return (
                <div className="mb-6">
                <div className="overflow-x-auto rounded-none border border-line">
                    <table className="w-full min-w-[520px] text-sm text-left">
                        <thead className="bg-raised text-ink">
                            <tr>
                                {block.head.map((h) => <th key={h} scope="col" className="px-4 py-2.5 font-semibold whitespace-nowrap">{h}</th>)}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-line">
                            {block.rows.map((row) => (
                                <tr key={row[0]}>
                                    {row.map((cell, j) => (
                                        <td key={j} className={`px-4 py-2.5 align-top ${j === 0 ? "font-medium text-ink" : ""}`}>{cell}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="sm:hidden mt-1.5 text-center text-[10px] text-faint">Swipe sideways to see every column</p>
                </div>
            );
        case "figure": {
            const { Diagram } = block;
            return (
                <figure className="my-8">
                    <div className="rounded-none border border-line bg-panel p-4 sm:p-6 overflow-x-auto">
                        {Diagram ? (
                            // Keep diagram labels readable on phones: scroll sideways instead of shrinking.
                            <div className="min-w-[600px]"><Diagram /></div>
                        ) : (
                            <img src={block.src} alt={block.alt} className="w-full h-auto rounded-xl" loading="lazy" />
                        )}
                    </div>
                    {Diagram && <p className="sm:hidden mt-1.5 text-center text-[10px] text-faint">Swipe sideways to see the whole diagram</p>}
                    {block.caption && (
                        <figcaption className="mt-2.5 text-center text-xs text-faint">{block.caption}</figcaption>
                    )}
                </figure>
            );
        }
        default:
            return null;
    }
}

export default function BlogPost({ post }) {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
        const prev = document.title;
        document.title = `${post.title} | Shashi Kant`;
        return () => { document.title = prev; };
    }, [post]);

    // The post's content is a separate file, loaded when the post is opened.
    const [content, setContent] = useState({ slug: null, blocks: null, failed: false });
    useEffect(() => {
        let active = true;
        post.load()
            .then((m) => { if (active) setContent({ slug: post.slug, blocks: m.default.blocks, failed: false }); })
            .catch(() => { if (active) setContent({ slug: post.slug, blocks: null, failed: true }); });
        return () => { active = false; };
    }, [post]);
    const ready = content.slug === post.slug;

    return (
        <Motion.main
            id="main"
            tabIndex={-1}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="pt-28 pb-20 px-5 sm:px-8 outline-none"
        >
            <article className="max-w-3xl mx-auto">
                <a
                    href="#blog"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-signal hover:gap-2.5 transition-all mb-8"
                >
                    <ArrowLeft size={14} /> Back to blog
                </a>

                <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${eyebrowFor(post.series)}`}>
                    {post.series} series · Part {post.part}
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-ink mb-4">
                    {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-xs text-faint mb-6">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-10 pb-8 border-b border-line">
                    {post.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-raised text-mute">
                            #{tag}
                        </span>
                    ))}
                </div>

                {post.cover && (
                    <img
                        src={post.cover}
                        alt=""
                        className="w-full h-auto rounded-none border border-line mb-10"
                    />
                )}

                <div className="text-sm sm:text-base text-mute">
                    {ready && content.blocks?.map((b, i) => <Block key={i} block={b} />)}
                    {ready && content.failed && (
                        <p className="py-10 text-center">
                            This post didn't load. Check your connection and{" "}
                            <button onClick={() => window.location.reload()} className="font-semibold text-signal underline">try again</button>.
                        </p>
                    )}
                    {!ready && (
                        <div className="space-y-3 py-2" aria-busy="true" aria-label="Loading post">
                            {[100, 92, 96, 70].map((w) => (
                                <div key={w} className="h-3.5 rounded-full bg-raised animate-pulse" style={{ width: `${w}%` }} />
                            ))}
                        </div>
                    )}
                </div>

                {post.series && <SeriesNav post={post} />}

                <div className="mt-12 pt-8 border-t border-line">
                    <a
                        href="#blog"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-signal hover:gap-2.5 transition-all"
                    >
                        <ArrowLeft size={14} /> Back to blog
                    </a>
                </div>
            </article>
        </Motion.main>
    );
}

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { getSeries, seriesMeta } from "../posts";

const eyebrowFor = (series) => seriesMeta[series]?.eyebrow ?? "text-blue-600 dark:text-blue-400";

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
                        <a href={`#/blog/${prev.slug}`} className="group rounded-2xl border border-gray-200 dark:border-white/8 hover:border-blue-300 dark:hover:border-blue-500/40 p-4 transition-colors">
                            <span className="flex items-center gap-1 text-[11px] font-semibold text-gray-400 mb-1"><ArrowLeft size={12} /> Part {prev.part}</span>
                            <span className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">{shortTitle(prev)}</span>
                        </a>
                    ) : <span className="hidden sm:block" />}
                    {next && (
                        <a href={`#/blog/${next.slug}`} className="group rounded-2xl border border-gray-200 dark:border-white/8 hover:border-blue-300 dark:hover:border-blue-500/40 p-4 text-right transition-colors">
                            <span className="flex items-center justify-end gap-1 text-[11px] font-semibold text-gray-400 mb-1">Part {next.part} <ArrowRight size={12} /></span>
                            <span className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">{shortTitle(next)}</span>
                        </a>
                    )}
                </div>
            )}

            <nav aria-label={`${post.series} series`} className="rounded-2xl bg-slate-50 dark:bg-[#1a1a2e] border border-gray-200 dark:border-white/8 p-5">
                <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${eyebrowFor(post.series)}`}>
                    {post.series} series
                </p>
                <ol className="space-y-1.5">
                    {parts.map((p) => (
                        <li key={p.slug} className="text-sm">
                            {p.slug === post.slug ? (
                                <span className="font-semibold text-gray-900 dark:text-white" aria-current="page">
                                    {p.part}. {shortTitle(p)} <span className="text-xs font-normal text-gray-400">(you're here)</span>
                                </span>
                            ) : (
                                <a href={`#/blog/${p.slug}`} className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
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
            {lead && <strong className="font-semibold text-gray-900 dark:text-white">{lead}</strong>}
            {lead && rest && (rest.startsWith("(") ? " " : ": ")}
            {rest}
        </li>
    );
}

function Block({ block }) {
    switch (block.type) {
        case "h2":
            return <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-10 mb-4">{block.text}</h2>;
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
                                className="font-medium text-blue-600 dark:text-blue-400 underline underline-offset-2 hover:text-blue-700 dark:hover:text-blue-300"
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
            return (
                <div className="mb-5 rounded-xl overflow-hidden border border-gray-200 dark:border-white/8">
                    <div className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-gray-400 bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/8">
                        {block.lang}
                    </div>
                    <pre className="p-4 overflow-x-auto text-xs leading-relaxed bg-gray-900 text-gray-100">
                        <code>{block.code}</code>
                    </pre>
                </div>
            );
        case "table":
            return (
                <div className="mb-6">
                <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-white/8">
                    <table className="w-full min-w-[520px] text-sm text-left">
                        <thead className="bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white">
                            <tr>
                                {block.head.map((h) => <th key={h} scope="col" className="px-4 py-2.5 font-semibold whitespace-nowrap">{h}</th>)}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                            {block.rows.map((row) => (
                                <tr key={row[0]}>
                                    {row.map((cell, j) => (
                                        <td key={j} className={`px-4 py-2.5 align-top ${j === 0 ? "font-medium text-gray-900 dark:text-white" : ""}`}>{cell}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <p className="sm:hidden mt-1.5 text-center text-[10px] text-gray-400">Swipe sideways to see every column</p>
                </div>
            );
        case "figure": {
            const { Diagram } = block;
            return (
                <figure className="my-8">
                    <div className="rounded-2xl border border-gray-200 dark:border-white/8 bg-white dark:bg-[#1a1a2e] p-4 sm:p-6 overflow-x-auto">
                        {Diagram ? (
                            // Keep diagram labels readable on phones: scroll sideways instead of shrinking.
                            <div className="min-w-[600px]"><Diagram /></div>
                        ) : (
                            <img src={block.src} alt={block.alt} className="w-full h-auto rounded-xl" loading="lazy" />
                        )}
                    </div>
                    {Diagram && <p className="sm:hidden mt-1.5 text-center text-[10px] text-gray-400">Swipe sideways to see the whole diagram</p>}
                    {block.caption && (
                        <figcaption className="mt-2.5 text-center text-xs text-gray-400 dark:text-gray-500">{block.caption}</figcaption>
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
        window.scrollTo(0, 0);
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
        <motion.main
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="pt-28 pb-20 px-4 sm:px-6 lg:px-8"
        >
            <article className="max-w-3xl mx-auto">
                <a
                    href="#blog"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:gap-2.5 transition-all mb-8"
                >
                    <ArrowLeft size={14} /> Back to blog
                </a>

                <p className={`text-xs font-semibold tracking-widest uppercase mb-3 ${eyebrowFor(post.series)}`}>
                    {post.series} series · Part {post.part}
                </p>
                <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-gray-900 dark:text-white mb-4">
                    {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 dark:text-gray-500 mb-6">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-10 pb-8 border-b border-gray-100 dark:border-white/6">
                    {post.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400">
                            #{tag}
                        </span>
                    ))}
                </div>

                {post.cover && (
                    <img
                        src={post.cover}
                        alt=""
                        className="w-full h-auto rounded-2xl border border-gray-200 dark:border-white/8 mb-10"
                    />
                )}

                <div className="text-sm sm:text-base text-gray-600 dark:text-gray-300">
                    {ready && content.blocks?.map((b, i) => <Block key={i} block={b} />)}
                    {ready && content.failed && (
                        <p className="py-10 text-center">
                            This post didn't load. Check your connection and{" "}
                            <button onClick={() => window.location.reload()} className="font-semibold text-blue-600 dark:text-blue-400 underline">try again</button>.
                        </p>
                    )}
                    {!ready && (
                        <div className="space-y-3 py-2" aria-busy="true" aria-label="Loading post">
                            {[100, 92, 96, 70].map((w) => (
                                <div key={w} className="h-3.5 rounded-full bg-gray-100 dark:bg-white/5 animate-pulse" style={{ width: `${w}%` }} />
                            ))}
                        </div>
                    )}
                </div>

                {post.series && <SeriesNav post={post} />}

                <div className="mt-12 pt-8 border-t border-gray-100 dark:border-white/6">
                    <a
                        href="#blog"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:gap-2.5 transition-all"
                    >
                        <ArrowLeft size={14} /> Back to blog
                    </a>
                </div>
            </article>
        </motion.main>
    );
}

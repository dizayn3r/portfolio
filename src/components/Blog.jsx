import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Section, SectionTitle } from "./ui";
import { posts as sitePosts, seriesMeta } from "../posts";
import { profile } from "../data/profile";

const shortTitle = (p) => p.title.replace(/^.*?Part \d+:\s*/, "");

const own = sitePosts.map((p) => ({ ...p, key: p.slug, tab: seriesMeta[p.series]?.tab ?? "Other", name: shortTitle(p), from: `${p.series}, part ${p.part}`, link: `#/blog/${p.slug}` }));

const devArticle = {
    key: "dev-clean-architecture", tab: "Flutter", name: "Clean Architecture with BLoC in Flutter: A Practical Guide", from: "DEV Community", readTime: "15 min read", external: true,
    excerpt: "A hands-on walkthrough of layers, folder structure and dependency flow, with code from production apps.",
    link: "https://dev.to/skntin/clean-architecture-with-bloc-in-flutter-a-practical-guide-5b4d",
};

// "All" opens with the first part of every series, then the rest.
const posts = [...own.filter((p) => p.part === 1), devArticle, ...own.filter((p) => p.part !== 1)];
const tabs = ["All", ...new Set(posts.map((p) => p.tab))];
const PAGE = 8;

export default function Blog() {
    const [tab, setTab] = useState("All");
    const [all, setAll] = useState(false);
    const list = tab === "All" ? posts : posts.filter((p) => p.tab === tab);
    const visible = all ? list : list.slice(0, PAGE);

    return (
        <Section id="blog" className="border-t border-line bg-panel">
            <SectionTitle id="blog" title="I write down what I learn.">
                {posts.length} posts on mobile, backend, cloud and design systems, with code and worked examples.
            </SectionTitle>

            <div className="mt-12 flex flex-wrap gap-x-1 gap-y-1" role="group" aria-label="Filter posts by topic">
                {tabs.map((t) => (
                    <button
                        key={t} onClick={() => { setTab(t); setAll(false); }} aria-pressed={tab === t}
                        className={`min-h-10 border-b-2 px-3 text-sm transition-colors ${tab === t ? "border-signal text-ink" : "border-transparent text-mute hover:text-ink"}`}
                    >
                        {t} <span className="font-mono text-xs text-faint">{t === "All" ? posts.length : posts.filter((p) => p.tab === t).length}</span>
                    </button>
                ))}
            </div>

            <ul className="mt-6 border-t border-line">
                {visible.map((p) => (
                    <li key={p.key} className="border-b border-line">
                        <a href={p.link} {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group grid gap-x-10 gap-y-2 py-6 md:grid-cols-[16rem_1fr_auto]">
                            <span className="font-mono text-xs leading-relaxed text-faint md:pt-1.5">{p.from}<span className="md:block"><span className="md:hidden">, </span>{p.readTime}</span></span>
                            <span>
                                <span className="block text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-signal">{p.name}</span>
                                <span className="mt-1.5 line-clamp-2 block max-w-[75ch] text-sm leading-relaxed text-mute">{p.excerpt}</span>
                            </span>
                            {p.external
                                ? <ArrowUpRight aria-hidden="true" className="size-5 self-center text-faint transition-colors group-hover:text-signal max-md:hidden" />
                                : <ArrowRight aria-hidden="true" className="size-5 self-center text-faint transition-[color,translate] group-hover:translate-x-1 group-hover:text-signal max-md:hidden" />}
                        </a>
                    </li>
                ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                {list.length > PAGE ? <button onClick={() => setAll(!all)} className="btn">{all ? "Show fewer" : `View ${list.length - PAGE} more`}</button> : <span />}
                <a href={profile.dev} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 text-sm text-mute hover:text-signal">Also on DEV Community <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
        </Section>
    );
}

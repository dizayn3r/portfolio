import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download } from "lucide-react";
import { Reveal } from "./ui";
import { profile } from "../data/profile";

const field = "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-ink placeholder:text-faint focus:border-signal focus:outline-none";

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    // There is no server behind this site, so the form opens the visitor's own mail app with the message ready.
    const submit = (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Hello from ${data.get("name")}`)}&body=${encodeURIComponent(data.get("message"))}`;
    };

    return (
        <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line py-24 sm:py-36">
            <div className="grid-field absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_70%)]" />
            <div className="wrap">
                <Reveal>
                    <h2 id="contact-title" className="display max-w-[17ch] text-[clamp(2.5rem,7vw,6.5rem)]">
                        Have a challenging engineering problem? <span className="text-signal">Let's build something meaningful.</span>
                    </h2>
                </Reveal>

                <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-24">
                    <form onSubmit={submit}>
                        <label htmlFor="name" className="label">Your name</label>
                        <input id="name" name="name" autoComplete="name" required className={field} />
                        <label htmlFor="message" className="label mt-8 block">What are you building?</label>
                        <textarea id="message" name="message" rows={4} required className={`${field} resize-none`} />
                        <button type="submit" className="btn btn-primary mt-8">Write the email</button>
                        <p className="mt-3 text-sm text-faint">Opens your mail app with the message filled in.</p>
                    </form>

                    <ul className="self-start border-t border-line">
                        <li className="flex items-center justify-between gap-4 border-b border-line py-5">
                            <a href={`mailto:${profile.email}`} className="min-w-0 break-words text-xl font-medium hover:text-signal sm:text-2xl">{profile.email}</a>
                            <button onClick={copy} aria-label={copied ? "Email address copied" : "Copy email address"} className="btn px-3.5">{copied ? <Check size={16} /> : <Copy size={16} />}</button>
                        </li>
                        {[["LinkedIn", profile.linkedin], ["GitHub", profile.github]].map(([name, href]) => (
                            <li key={name} className="border-b border-line">
                                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-5 text-xl font-medium hover:text-signal sm:text-2xl">{name} <ArrowUpRight aria-hidden="true" className="text-faint transition-colors group-hover:text-signal" /></a>
                            </li>
                        ))}
                        <li className="border-b border-line">
                            <a href={profile.resume} download className="group flex items-center justify-between py-5 text-xl font-medium hover:text-signal sm:text-2xl">Download resume <Download aria-hidden="true" className="text-faint transition-colors group-hover:text-signal" /></a>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}

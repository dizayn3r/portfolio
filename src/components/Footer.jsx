import { profile, sections } from "../data/profile";

export default function Footer() {
    return (
        <footer className="border-t border-line py-10">
            <div className="wrap flex flex-col gap-6 text-sm text-mute lg:flex-row lg:items-center lg:justify-between">
                <p>© {new Date().getFullYear()} {profile.name}, Tech Lead in {profile.location}</p>
                <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-1">
                    {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="py-1.5 hover:text-signal">{s.label}</a>)}
                </nav>
            </div>
        </footer>
    );
}

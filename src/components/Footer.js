export default function Footer() {
    const links = [
        { label: "Home", href: "#hero" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Work", href: "#work" },
        { label: "Process", href: "#process" },
        { label: "Experience", href: "#experience" },
        { label: "Contact", href: "#contact" },
    ];

    const socials = [
        { label: "LinkedIn", href: "#" },
        { label: "Behance", href: "#" },
        { label: "Dribbble", href: "#" },
        { label: "Twitter", href: "#" },
    ];

    return (
        <footer className="py-16 px-6 md:px-12 border-t border-black/5 bg-[#0A192F] text-white">
            <div className="max-w-[1200px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
                    {/* Brand */}
                    <div>
                        <div className="serif text-3xl italic font-medium mb-2">Dev Shrimali</div>
                        <div className="text-[11px] uppercase tracking-[0.25em] text-white/40">Senior UX Designer · Ahmedabad, India</div>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-3">
                        <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-1">Navigation</div>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                            {links.map(link => (
                                <a key={link.label} href={link.href} className="text-[11px] uppercase tracking-[0.2em] text-white/50 hover:text-white/90 transition-colors duration-200">
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Social */}
                    <div className="flex flex-col gap-3">
                        <div className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold mb-1">Connect</div>
                        {socials.map(s => (
                            <a key={s.label} href={s.href} className="text-[11px] uppercase tracking-[0.2em] text-white/50 hover:text-white/90 transition-colors duration-200">
                                {s.label}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div className="w-full h-[1px] bg-white/8 mb-8" />

                {/* Bottom row */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-[10px] uppercase tracking-[0.5em] text-white/25">© 2026 Dev Shrimali. All rights reserved.</p>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">UX Designer · Design Systems · Product Strategy</p>
                </div>
            </div>
        </footer>
    );
}

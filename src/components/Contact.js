"use client";
import { useEffect, useRef, useState } from "react";

export default function Contact() {
    const sectionRef = useRef(null);
    const [formState, setFormState] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll(".scroll-reveal").forEach((el, i) => {
                            setTimeout(() => el.classList.add("active"), i * 150);
                        });
                    }
                });
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    const contactLinks = [
        {
            label: "Email",
            value: "devshrimali@email.com",
            href: "mailto:devshrimali@email.com",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
            ),
        },
        {
            label: "LinkedIn",
            value: "linkedin.com/in/devshrimali",
            href: "https://linkedin.com/in/devshrimali",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                </svg>
            ),
        },
        {
            label: "Location",
            value: "Ahmedabad, India",
            href: "#",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
            ),
        },
    ];

    return (
        <section id="contact" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-[#F8F9FB] relative overflow-hidden">
            {/* Background decorative */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(29,78,216,0.06),transparent_60%)] pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1D4ED8]/20 to-transparent" />

            <div className="max-w-[1200px] mx-auto">
                {/* Centered Header */}
                <div className="text-center mb-16">
                    <div className="scroll-reveal mb-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D4ED8]">Connect</span>
                    </div>
                    <div className="scroll-reveal">
                        <h2 className="serif text-5xl md:text-7xl italic font-medium text-[#0A192F] leading-tight">
                            Let's Build Something
                            <br />
                            <span className="text-[#1D4ED8]">Meaningful</span>
                        </h2>
                    </div>
                    <div className="scroll-reveal mt-6 mx-auto w-16 h-[1px] bg-[#1D4ED8]" />
                    <p className="scroll-reveal mt-8 text-lg text-[#475569] max-w-xl mx-auto leading-relaxed">
                        If you are building a product and need structured thinking with strategic clarity, let's connect.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left -- Contact Info */}
                    <div className="flex flex-col gap-6">
                        {contactLinks.map((link, idx) => (
                            <div key={link.label} className="scroll-reveal" style={{ transitionDelay: `${idx * 100}ms` }}>
                                <a
                                    href={link.href}
                                    className="group flex items-center gap-5 p-6 bg-white border border-black/8 hover:border-[#1D4ED8]/30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                                >
                                    <div className="w-11 h-11 flex items-center justify-center border border-black/8 text-[#1D4ED8] group-hover:bg-[#0A192F] group-hover:text-white group-hover:border-[#0A192F] transition-all duration-300 flex-shrink-0">
                                        {link.icon}
                                    </div>
                                    <div>
                                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] font-bold mb-1">{link.label}</div>
                                        <div className="text-sm font-semibold text-[#0A192F]">{link.value}</div>
                                    </div>
                                    <div className="ml-auto text-[#CBD5E1] group-hover:text-[#1D4ED8] transition-colors duration-300">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </div>
                                </a>
                            </div>
                        ))}

                        {/* CTA Buttons */}
                        <div className="scroll-reveal flex flex-col sm:flex-row gap-3 mt-4">
                            <a
                                href="mailto:devshrimali@email.com"
                                className="group inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#0A192F] text-white text-[12px] uppercase tracking-[0.2em] font-bold hover:bg-[#1D4ED8] transition-all duration-300"
                            >
                                Get in Touch
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
                                    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="group inline-flex items-center justify-center gap-3 px-7 py-4 border border-[#0A192F]/20 text-[#0A192F] text-[12px] uppercase tracking-[0.2em] font-bold hover:bg-[#0A192F] hover:text-white transition-all duration-300"
                            >
                                Download Resume
                                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-0.5 transition-transform">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Right -- Quick Message Form */}
                    <div className="scroll-reveal">
                        <div className="bg-white border border-black/8 p-8">
                            <h3 className="text-lg font-bold text-[#0A192F] mb-1">Send a Message</h3>
                            <p className="text-sm text-[#64748B] mb-7">I'll get back to you within 24 hours.</p>

                            {submitted ? (
                                <div className="py-12 text-center">
                                    <div className="w-14 h-14 bg-[#10B981] flex items-center justify-center mx-auto mb-4">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>
                                    <div className="font-bold text-[#0A192F] mb-2">Message Sent!</div>
                                    <p className="text-sm text-[#64748B]">Thanks for reaching out. I'll be in touch soon.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <label htmlFor="contact-name" className="block text-[11px] uppercase tracking-[0.2em] text-[#94A3B8] font-bold mb-2">Name</label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            required
                                            value={formState.name}
                                            onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                                            placeholder="Your Name"
                                            className="w-full px-4 py-3.5 border border-black/10 bg-[#F8F9FB] text-sm text-[#0A192F] placeholder-[#CBD5E1] focus:outline-none focus:border-[#1D4ED8] transition-colors duration-200"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-email" className="block text-[11px] uppercase tracking-[0.2em] text-[#94A3B8] font-bold mb-2">Email</label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            required
                                            value={formState.email}
                                            onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                                            placeholder="your@email.com"
                                            className="w-full px-4 py-3.5 border border-black/10 bg-[#F8F9FB] text-sm text-[#0A192F] placeholder-[#CBD5E1] focus:outline-none focus:border-[#1D4ED8] transition-colors duration-200"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="contact-message" className="block text-[11px] uppercase tracking-[0.2em] text-[#94A3B8] font-bold mb-2">Message</label>
                                        <textarea
                                            id="contact-message"
                                            required
                                            rows={5}
                                            value={formState.message}
                                            onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                                            placeholder="Tell me about your project..."
                                            className="w-full px-4 py-3.5 border border-black/10 bg-[#F8F9FB] text-sm text-[#0A192F] placeholder-[#CBD5E1] focus:outline-none focus:border-[#1D4ED8] transition-colors duration-200 resize-none"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="group w-full py-4 bg-[#0A192F] text-white text-[12px] uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-3 hover:bg-[#1D4ED8] transition-all duration-300"
                                    >
                                        Send Message
                                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform duration-300">
                                            <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                                        </svg>
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

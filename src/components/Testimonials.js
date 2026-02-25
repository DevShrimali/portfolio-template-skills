"use client";
import { useEffect, useRef, useState } from "react";

const testimonials = [
    {
        quote: "Dev transformed our platform into a structured and scalable system. The clarity in design significantly improved both user engagement and conversions.",
        name: "Sarah Mitchell",
        title: "Product Manager",
        company: "Innovate Studio",
        initials: "SM",
        color: "#1D4ED8",
    },
    {
        quote: "Working with Dev was exceptional. He has this rare ability to understand complex business requirements and translate them into simple, elegant UX solutions that actually work.",
        name: "Rahul Patel",
        title: "CEO & Founder",
        company: "TechVenture",
        initials: "RP",
        color: "#8B5CF6",
    },
    {
        quote: "The design system Dev delivered reduced our development time by 40%. It's comprehensive, scalable, and beautifully documented. Our entire team loves working with it.",
        name: "Emma Chen",
        title: "Engineering Lead",
        company: "Digital Craft Agency",
        initials: "EC",
        color: "#10B981",
    },
    {
        quote: "Dev's research-first approach uncovered insights we'd completely missed. The resulting redesign boosted our conversion rate by 28% — a result we hadn't expected so quickly.",
        name: "James O'Reilly",
        title: "Head of Growth",
        company: "E-Commerce Corp",
        initials: "JO",
        color: "#F59E0B",
    },
];

export default function Testimonials() {
    const sectionRef = useRef(null);
    const [activeIdx, setActiveIdx] = useState(0);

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

    return (
        <section id="testimonials" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-[#F8F9FB] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_50%_0%,rgba(29,78,216,0.04),transparent_60%)] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16 text-center">
                    <div className="scroll-reveal mb-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D4ED8]">Social Proof</span>
                    </div>
                    <div className="scroll-reveal">
                        <h2 className="serif text-5xl md:text-6xl italic font-medium text-[#0A192F] leading-tight">
                            What Clients Say
                        </h2>
                    </div>
                    <div className="scroll-reveal mt-6 mx-auto w-16 h-[1px] bg-[#1D4ED8]" />
                </div>

                {/* Featured Quote */}
                <div className="scroll-reveal mb-10">
                    <div className="bg-white border border-black/5 p-10 md:p-14 relative overflow-hidden">
                        {/* Large opening quote */}
                        <div className="serif text-[7rem] leading-none text-[#1D4ED8]/10 absolute top-4 left-8 select-none font-bold">&ldquo;</div>

                        <p className="serif text-2xl md:text-3xl italic text-[#0A192F] leading-relaxed relative z-10 max-w-3xl mx-auto text-center">
                            &ldquo;{testimonials[activeIdx].quote}&rdquo;
                        </p>

                        <div className="mt-10 flex flex-col items-center gap-2">
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                                style={{ backgroundColor: testimonials[activeIdx].color }}
                            >
                                {testimonials[activeIdx].initials}
                            </div>
                            <div className="text-center">
                                <div className="font-bold text-[#0A192F]">{testimonials[activeIdx].name}</div>
                                <div className="text-sm text-[#64748B]">{testimonials[activeIdx].title}, {testimonials[activeIdx].company}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Selector dots + mini testimonial cards */}
                <div className="scroll-reveal grid grid-cols-2 md:grid-cols-4 gap-4">
                    {testimonials.map((t, idx) => (
                        <button
                            key={t.name}
                            onClick={() => setActiveIdx(idx)}
                            className={`text-left p-5 border transition-all duration-300 cursor-pointer group ${activeIdx === idx ? 'bg-white border-[#1D4ED8]/30 shadow-lg' : 'bg-white/50 border-black/5 hover:bg-white hover:shadow-md'}`}
                        >
                            <div className="flex items-center gap-2 mb-3">
                                <div
                                    className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                                    style={{ backgroundColor: t.color }}
                                >
                                    {t.initials}
                                </div>
                                <div>
                                    <div className="text-xs font-bold text-[#0A192F]">{t.name}</div>
                                    <div className="text-[10px] text-[#94A3B8]">{t.title}</div>
                                </div>
                            </div>
                            <p className="text-xs text-[#64748B] leading-relaxed line-clamp-3">&ldquo;{t.quote}&rdquo;</p>

                            {activeIdx === idx && (
                                <div className="mt-3 w-6 h-[2px]" style={{ backgroundColor: t.color }} />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";
import { useEffect, useRef } from "react";

const experiences = [
    {
        role: "Senior UI/UX Designer",
        company: "Innovate Studio",
        period: "Aug 2022 – Present",
        type: "Full-Time",
        highlights: [
            "Led 15+ product design initiatives across web and mobile platforms",
            "Increased onboarding conversion by 22% through structured UX improvements",
            "Built a scalable design system adopted by 4 engineering teams",
            "Collaborated cross-functionally with product, dev, and marketing teams",
        ],
        current: true,
    },
    {
        role: "UI/UX Designer",
        company: "Digital Craft Agency",
        period: "Jan 2020 – Jul 2022",
        type: "Full-Time",
        highlights: [
            "Redesigned core product flows for 8+ enterprise clients",
            "Reduced user drop-off by 34% through usability testing & iteration",
            "Mentored 2 junior designers and established design review processes",
            "Delivered projects across e-commerce, healthcare, and fintech verticals",
        ],
        current: false,
    },
    {
        role: "Junior UX Designer",
        company: "BrightPixel Labs",
        period: "Jun 2018 – Dec 2019",
        type: "Full-Time",
        highlights: [
            "Conducted user research and usability testing for mobile products",
            "Created interactive prototypes and user flow documentation",
            "Collaborated on design systems and component library foundations",
            "Contributed to 10+ client project launches",
        ],
        current: false,
    },
];

export default function Experience() {
    const sectionRef = useRef(null);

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
        <section id="experience" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-white relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="scroll-reveal mb-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D4ED8]">Career</span>
                    </div>
                    <div className="scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <h2 className="serif text-5xl md:text-6xl italic font-medium text-[#0A192F] leading-tight">
                            Experience
                        </h2>
                        <p className="text-sm text-[#475569] max-w-xs leading-relaxed">
                            Professional maturity built through measurable contributions.
                        </p>
                    </div>
                    <div className="mt-8 w-16 h-[1px] bg-[#1D4ED8]" />
                </div>

                {/* Timeline */}
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-0 md:left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#1D4ED8]/30 via-[#1D4ED8]/10 to-transparent ml-[7px] md:ml-0 hidden sm:block" />

                    <div className="space-y-0">
                        {experiences.map((exp, idx) => (
                            <div key={exp.role + exp.company} className="scroll-reveal relative pl-0 sm:pl-16 md:pl-20 group" style={{ transitionDelay: `${idx * 120}ms` }}>
                                {/* Timeline dot */}
                                <div className={`absolute left-0 md:left-6 top-8 w-4 h-4 border-2 rounded-full transition-colors duration-300 hidden sm:flex items-center justify-center ${exp.current ? 'bg-[#1D4ED8] border-[#1D4ED8]' : 'bg-white border-[#CBD5E1] group-hover:border-[#1D4ED8]'}`} style={{ top: '2rem', zIndex: 1 }}>
                                    {exp.current && (
                                        <span className="absolute w-2 h-2 rounded-full bg-white" />
                                    )}
                                </div>

                                <div className={`py-10 border-b border-black/5 ${idx === experiences.length - 1 ? 'border-b-0' : ''}`}>
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-3 mb-2">
                                                <h3 className="text-xl font-bold text-[#0A192F]">{exp.role}</h3>
                                                {exp.current && (
                                                    <span className="px-2 py-0.5 text-[10px] bg-[#1D4ED8] text-white uppercase tracking-[0.15em] font-bold">Current</span>
                                                )}
                                            </div>
                                            <div className="text-base font-semibold text-[#1D4ED8]">{exp.company}</div>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <div className="text-sm font-medium text-[#64748B]">{exp.period}</div>
                                            <div className="text-[11px] uppercase tracking-[0.15em] text-[#94A3B8] mt-1">{exp.type}</div>
                                        </div>
                                    </div>

                                    <ul className="space-y-3">
                                        {exp.highlights.map((h) => (
                                            <li key={h} className="flex items-start gap-3 text-sm text-[#475569] leading-relaxed">
                                                <span className="mt-2 w-4 h-[1px] bg-[#1D4ED8]/40 flex-shrink-0" />
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

"use client";
import { useEffect, useRef } from "react";

const steps = [
    {
        number: "01",
        title: "Discover",
        description: "Understand business goals, stakeholders, and user pain points through comprehensive research and stakeholder interviews.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
        ),
    },
    {
        number: "02",
        title: "Define",
        description: "Translate insights into structured strategy and clear information architecture that aligns business and user objectives.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
            </svg>
        ),
    },
    {
        number: "03",
        title: "Design",
        description: "Wireframes evolve into high-fidelity UI and interactive prototypes with systematic components and visual hierarchy.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 19 7-7 3 3-7 7-3-3z" /><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="m2 2 7.586 7.586" /><circle cx="11" cy="11" r="2" />
            </svg>
        ),
    },
    {
        number: "04",
        title: "Validate",
        description: "Test with real users, collect structured feedback, and iterate rapidly to improve clarity and performance.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
            </svg>
        ),
    },
    {
        number: "05",
        title: "Deliver",
        description: "Developer handoff with comprehensive documentation, design tokens, and scalable system delivery for sustained success.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" /><path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" />
            </svg>
        ),
    },
];

export default function Process() {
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
        <section id="process" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-[#F5F6F8] relative overflow-hidden">
            {/* Background decorative */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(29,78,216,0.04)_0%,transparent_70%)] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-20 text-center">
                    <div className="scroll-reveal mb-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D4ED8]">How I Work</span>
                    </div>
                    <div className="scroll-reveal">
                        <h2 className="serif text-5xl md:text-6xl italic font-medium text-[#0A192F] leading-tight">
                            My Design Process
                        </h2>
                    </div>
                    <div className="scroll-reveal mt-6 mx-auto w-16 h-[1px] bg-[#1D4ED8]" />
                </div>

                {/* Steps — Horizontal desktop / Vertical mobile */}
                <div className="relative">
                    {/* Connecting line (desktop only) */}
                    <div className="hidden lg:block absolute top-10 left-[calc(10%+28px)] right-[calc(10%+28px)] h-[1px] bg-gradient-to-r from-transparent via-[#1D4ED8]/30 to-transparent" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
                        {steps.map((step, idx) => (
                            <div
                                key={step.number}
                                className="scroll-reveal group flex flex-col items-center text-center lg:items-start lg:text-left relative"
                                style={{ transitionDelay: `${idx * 120}ms` }}
                            >
                                {/* Step indicator */}
                                <div className="relative mb-6">
                                    <div className="w-14 h-14 border border-[#0A192F]/10 bg-white flex items-center justify-center text-[#1D4ED8] group-hover:bg-[#0A192F] group-hover:text-white group-hover:border-[#0A192F] transition-all duration-400 z-10 relative">
                                        {step.icon}
                                    </div>
                                </div>

                                <div className="serif text-[13px] italic text-[#1D4ED8] mb-1">{step.number}</div>
                                <h3 className="text-base font-bold text-[#0A192F] mb-3 tracking-tight">{step.title}</h3>
                                <p className="text-sm text-[#64748B] leading-relaxed">{step.description}</p>

                                {/* Mobile connector */}
                                {idx < steps.length - 1 && (
                                    <div className="lg:hidden mt-6 w-[1px] h-8 bg-gradient-to-b from-[#1D4ED8]/30 to-transparent mx-auto" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

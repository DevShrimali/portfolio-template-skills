"use client";
import { useEffect, useRef } from "react";

const stats = [
    { value: "30+", label: "Projects Delivered" },
    { value: "7+", label: "Years Experience" },
    { value: "Web & Mobile", label: "Products" },
    { value: "Design Systems", label: "Specialist" },
    { value: "End-to-End", label: "Product Ownership" },
];

export default function About() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll(".scroll-reveal").forEach((el, i) => {
                            setTimeout(() => el.classList.add("active"), i * 120);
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
        <section id="about" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-[#F8F9FB] relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.06)_0%,transparent_70%)] pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.05)_0%,transparent_70%)] pointer-events-none" />

            <div className="max-w-[1200px] mx-auto">
                {/* Section Label */}


                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
                    {/* Left – Text Content */}
                    <div className="flex flex-col gap-8">
                        <div className="scroll-reveal">
                            <h2 className="serif text-5xl md:text-6xl italic font-medium text-[#0A192F] leading-tight mb-4">
                                About Me
                            </h2>
                            <p className="text-base font-semibold uppercase tracking-[0.15em] text-[#1D4ED8]">
                                Strategic UX Designer crafting structured, scalable digital systems.
                            </p>
                        </div>

                        <div className="scroll-reveal space-y-4 text-[#334155] font-light text-lg leading-relaxed">
                            <p>
                                I am a UX Designer with <strong className="font-semibold text-[#0A192F]">7+ years of experience</strong> transforming abstract business requirements into intuitive, high-performing digital experiences.
                            </p>
                            <p className="text-base">
                                My approach combines:
                            </p>
                            <ul className="space-y-3 text-base">
                                {["Systems thinking", "Clear information architecture", "Functional visual hierarchy", "Conversion-focused design", "Research-backed decisions"].map((item) => (
                                    <li key={item} className="flex items-center gap-4 text-[#475569]">
                                        <span className="w-5 h-[1px] bg-[#1D4ED8] flex-shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <p className="text-base mt-4">
                                From discovery to developer handoff, I ensure every layout serves a defined strategic purpose.
                            </p>
                        </div>
                    </div>

                    {/* Right – Stats and CTA */}
                    <div className="flex flex-col gap-10 lg:pt-4">
                        {/* Stats Grid */}
                        <div className="scroll-reveal grid grid-cols-2 gap-4">
                            {stats.map((stat) => (
                                <div key={stat.label} className="group p-6 border border-black/8 bg-white hover:border-[#1D4ED8]/30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 cursor-default">
                                    <div className="serif text-3xl italic text-[#0A192F] font-medium">{stat.value}</div>
                                    <div className="text-[11px] uppercase tracking-[0.15em] text-gray-500 mt-2">{stat.label}</div>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <div className="scroll-reveal text-left">
                            <a
                                href="#work"
                                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#0A192F] text-white text-[12px] uppercase tracking-[0.2em] font-bold hover:bg-[#1D4ED8] transition-all duration-300"
                            >
                                View My Work
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform duration-300">
                                    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

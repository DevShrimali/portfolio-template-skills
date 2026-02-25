"use client";
import { useEffect, useRef } from "react";

const skillCategories = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" />
                <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" /><line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
                <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" /><line x1="14.83" y1="9.17" x2="18.36" y2="5.64" />
                <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
            </svg>
        ),
        category: "UX Strategy",
        description: "Connecting research insights to product architecture with precision.",
        skills: ["User Research", "Information Architecture", "User Flows", "Wireframing", "Usability Testing", "Interaction Design"],
        accent: "#8B5CF6",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
            </svg>
        ),
        category: "UI Design",
        description: "Crafting high-fidelity interfaces that are both beautiful and functional.",
        skills: ["High-Fidelity Interfaces", "Design Systems", "Visual Hierarchy", "Responsive Design", "Accessibility Principles", "Component Libraries"],
        accent: "#1D4ED8",
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                <line x1="19" y1="12" x2="5" y2="12" />
            </svg>
        ),
        category: "Tools & Technologies",
        description: "Industry-standard tools for efficient, collaborative design delivery.",
        skills: ["Figma", "Adobe Creative Suite", "Miro", "Notion", "Webflow", "Basic HTML/CSS"],
        accent: "#10B981",
    },
];

export default function Skills() {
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
        <section id="skills" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-white relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="scroll-reveal mb-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D4ED8]">Capabilities</span>
                    </div>
                    <div className="scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <h2 className="serif text-5xl md:text-6xl italic font-medium text-[#0A192F] leading-tight">
                            Skills & Expertise
                        </h2>
                        <p className="text-sm text-[#475569] max-w-xs leading-relaxed">
                            Structured capability areas shaped by years of end-to-end product ownership.
                        </p>
                    </div>
                    <div className="mt-8 w-16 h-[1px] bg-[#1D4ED8]" />
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((cat, idx) => (
                        <div
                            key={cat.category}
                            className="scroll-reveal group p-8 border border-black/8 bg-white hover:shadow-2xl hover:-translate-y-1 transition-all duration-400 cursor-default relative overflow-hidden"
                            style={{ transitionDelay: `${idx * 80}ms` }}
                        >
                            {/* Top accent line */}
                            <div
                                className="absolute top-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-500"
                                style={{ backgroundColor: cat.accent }}
                            />

                            {/* Icon */}
                            <div
                                className="mb-6 w-14 h-14 flex items-center justify-center border border-black/8 group-hover:border-transparent transition-colors duration-300"
                                style={{ color: cat.accent }}
                            >
                                {cat.icon}
                            </div>

                            <h3 className="text-lg font-bold text-[#0A192F] mb-2 tracking-tight">{cat.category}</h3>
                            <p className="text-sm text-[#64748B] mb-6 leading-relaxed">{cat.description}</p>

                            <ul className="space-y-2.5">
                                {cat.skills.map((skill) => (
                                    <li key={skill} className="flex items-center gap-2.5 text-sm text-[#334155]">
                                        <span className="w-4 h-[1px] flex-shrink-0" style={{ backgroundColor: cat.accent }} />
                                        {skill}
                                    </li>
                                ))}
                            </ul>

                            {/* Background glow on hover */}
                            <div
                                className="absolute -bottom-16 -right-16 w-32 h-32 rounded-full opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none"
                                style={{ backgroundColor: cat.accent }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

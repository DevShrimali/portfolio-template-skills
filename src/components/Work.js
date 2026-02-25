"use client";
import { useEffect, useRef } from "react";

const projects = [
    {
        id: 1,
        title: "E-Commerce Platform Modernization",
        description: "Redesigned a legacy e-commerce platform to improve scalability, usability, and conversion performance.",
        role: "UX Research · UI Design · Design System",
        results: ["+28% Conversion Rate", "-40% Checkout Drop-Off", "Improved Mobile Engagement"],
        tag: "E-Commerce",
        color: "#1D4ED8",
        bg: "from-[#EEF2FF] to-[#DBEAFE]",
    },
    {
        id: 2,
        title: "Healthcare Patient Portal Redesign",
        description: "Simplified complex patient workflows and medical records access for a leading hospital network.",
        role: "UX Strategy · UI Design · Accessibility",
        results: ["+35% Task Completion", "-55% Support Tickets", "WCAG 2.1 AA Compliant"],
        tag: "Healthcare",
        color: "#10B981",
        bg: "from-[#ECFDF5] to-[#D1FAE5]",
    },
    {
        id: 3,
        title: "SaaS Analytics Dashboard",
        description: "Built a comprehensive data visualization dashboard enabling real-time business decisions for enterprise clients.",
        role: "UI Design · Prototyping · Dev Handoff",
        results: ["+42% Daily Active Users", "-30% Onboarding Time", "Reduced Churn by 18%"],
        tag: "SaaS",
        color: "#8B5CF6",
        bg: "from-[#F5F3FF] to-[#EDE9FE]",
    },
    {
        id: 4,
        title: "FinTech Mobile App",
        description: "Designed an intuitive mobile banking experience for a digital-first fintech startup targeting Gen Z.",
        role: "Mobile UX · Interaction Design · Prototype",
        results: ["4.8★ App Store Rating", "+60% Retention Rate", "Featured by Apple"],
        tag: "FinTech",
        color: "#F59E0B",
        bg: "from-[#FFFBEB] to-[#FEF3C7]",
    },
    {
        id: 5,
        title: "EdTech Learning Platform",
        description: "Created an engaging, gamified learning experience increasing course completion rates across all user groups.",
        role: "UX Research · Gamification · UI Design",
        results: ["+70% Course Completion", "+90 NPS Score", "50K+ Active Learners"],
        tag: "EdTech",
        color: "#EC4899",
        bg: "from-[#FDF2F8] to-[#FCE7F3]",
    },
    {
        id: 6,
        title: "Enterprise Design System",
        description: "Built a scalable, token-based design system used across 12 product teams at a Fortune 500 company.",
        role: "Design Systems · Documentation · Governance",
        results: ["200+ Components", "40% Faster Dev Cycles", "Adopted by 12 Teams"],
        tag: "Design System",
        color: "#0A192F",
        bg: "from-[#F1F5F9] to-[#E2E8F0]",
    },
];

export default function Work() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.querySelectorAll(".scroll-reveal").forEach((el, i) => {
                            setTimeout(() => el.classList.add("active"), i * 100);
                        });
                    }
                });
            },
            { threshold: 0.05 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="work" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-white relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="scroll-reveal mb-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D4ED8]">Portfolio</span>
                    </div>
                    <div className="scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <h2 className="serif text-5xl md:text-6xl italic font-medium text-[#0A192F] leading-tight">
                            Featured Work
                        </h2>
                        <p className="text-sm text-[#475569] max-w-xs leading-relaxed">
                            Measurable impact through structured thinking and purposeful design.
                        </p>
                    </div>
                    <div className="mt-8 w-16 h-[1px] bg-[#1D4ED8]" />
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, idx) => (
                        <div
                            key={project.id}
                            className="scroll-reveal group border border-black/8 bg-white hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-400 cursor-pointer overflow-hidden flex flex-col"
                            style={{ transitionDelay: `${idx * 80}ms` }}
                        >
                            {/* Image Area */}
                            <div className={`h-52 bg-gradient-to-br ${project.bg} relative overflow-hidden flex items-center justify-center`}>
                                <div
                                    className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    style={{ background: `radial-gradient(circle at 30% 40%, ${project.color}15, transparent 60%)` }}
                                />

                                {/* Geometric decorative pattern */}
                                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[length:20px_20px]" />

                                {/* Project number */}
                                <span className="serif text-[8rem] font-bold leading-none opacity-10 select-none" style={{ color: project.color }}>
                                    {String(project.id).padStart(2, "0")}
                                </span>

                                {/* Tag */}
                                <div
                                    className="absolute top-4 left-4 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white"
                                    style={{ backgroundColor: project.color }}
                                >
                                    {project.tag}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-7 flex flex-col flex-1">
                                <h3 className="font-bold text-[#0A192F] text-lg leading-snug mb-2">{project.title}</h3>
                                <p className="text-sm text-[#64748B] leading-relaxed mb-4 flex-1">{project.description}</p>

                                <div className="text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] mb-4 font-medium">{project.role}</div>

                                {/* Results */}
                                <div className="space-y-1.5 mb-6">
                                    {project.results.map((r) => (
                                        <div key={r} className="flex items-center gap-2 text-sm">
                                            <span className="w-3 h-3 flex-shrink-0" style={{ color: project.color }}>
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                                    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
                                                </svg>
                                            </span>
                                            <span className="font-semibold text-[#0A192F]">{r}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* CTA */}
                                <button
                                    className="group/btn flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] font-bold transition-all duration-300"
                                    style={{ color: project.color }}
                                >
                                    View Case Study
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover/btn:translate-x-1 transition-transform duration-300">
                                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

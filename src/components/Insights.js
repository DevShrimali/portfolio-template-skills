"use client";
import { useEffect, useRef } from "react";

const articles = [
    {
        id: 1,
        category: "UX Strategy",
        title: "Why Information Architecture Is the Foundation of Every Great Product",
        summary: "Most design failures trace back to poor IA. Learn how structured thinking before any visual design saves costly redesigns and improves conversion.",
        readTime: "6 min read",
        color: "#1D4ED8",
        bg: "from-[#EEF2FF] to-[#DBEAFE]",
    },
    {
        id: 2,
        category: "Design Systems",
        title: "Building a Design System That Developers Actually Want to Use",
        summary: "A design system's value is in its adoption. Discover the principles that make design systems scalable, collaborative, and developer-friendly.",
        readTime: "8 min read",
        color: "#8B5CF6",
        bg: "from-[#F5F3FF] to-[#EDE9FE]",
    },
    {
        id: 3,
        category: "Conversion",
        title: "The UX Metrics That Actually Matter for Business Growth",
        summary: "Beyond aesthetics — how to measure UX impact through task completion rates, conversion, and retention, and communicate it to stakeholders.",
        readTime: "5 min read",
        color: "#10B981",
        bg: "from-[#ECFDF5] to-[#D1FAE5]",
    },
];

export default function Insights() {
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
        <section id="insights" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-white relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="scroll-reveal mb-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D4ED8]">Thinking</span>
                    </div>
                    <div className="scroll-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <h2 className="serif text-5xl md:text-6xl italic font-medium text-[#0A192F] leading-tight">
                            Insights on UX & Systems
                        </h2>
                        <a href="#" className="group flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] font-bold text-[#1D4ED8] hover:text-[#0A192F] transition-colors duration-300 flex-shrink-0">
                            View All
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform duration-300">
                                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                            </svg>
                        </a>
                    </div>
                    <div className="mt-8 w-16 h-[1px] bg-[#1D4ED8]" />
                </div>

                {/* Articles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {articles.map((article, idx) => (
                        <article
                            key={article.id}
                            className="scroll-reveal group border border-black/8 bg-white hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-400 cursor-pointer overflow-hidden flex flex-col"
                            style={{ transitionDelay: `${idx * 100}ms` }}
                        >
                            {/* Image */}
                            <div className={`h-44 bg-gradient-to-br ${article.bg} relative overflow-hidden flex items-center justify-center`}>
                                <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[length:18px_18px]" />
                                <div
                                    className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full opacity-20"
                                    style={{ backgroundColor: article.color }}
                                />
                                <div
                                    className="absolute top-4 left-4 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white"
                                    style={{ backgroundColor: article.color }}
                                >
                                    {article.category}
                                </div>

                                {/* Abstract icon */}
                                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-15" style={{ color: article.color }}>
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
                                </svg>
                            </div>

                            {/* Content */}
                            <div className="p-7 flex flex-col flex-1">
                                <h3 className="font-bold text-[#0A192F] text-base leading-snug mb-3">{article.title}</h3>
                                <p className="text-sm text-[#64748B] leading-relaxed flex-1 mb-5">{article.summary}</p>

                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] uppercase tracking-[0.15em] text-[#94A3B8] font-medium">{article.readTime}</span>
                                    <button
                                        className="group/btn flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300"
                                        style={{ color: article.color }}
                                    >
                                        Read More
                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover/btn:translate-x-0.5 transition-transform duration-300">
                                            <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";
import { useEffect, useRef } from "react";

const education = [
    {
        degree: "B.Tech – Computer Science & Engineering",
        institution: "National Institute of Technology",
        period: "2014 – 2018",
        detail: "Focused on Human-Computer Interaction and Visual Computing",
    },
];

const certifications = [
    {
        title: "Google UX Design Certificate",
        issuer: "Google / Coursera",
        year: "2022",
        color: "#1D4ED8",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
            </svg>
        ),
    },
    {
        title: "UX Design Fundamentals",
        issuer: "Interaction Design Foundation",
        year: "2021",
        color: "#8B5CF6",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
        ),
    },
    {
        title: "Advanced Figma Workshop",
        issuer: "Figma Academy",
        year: "2023",
        color: "#EC4899",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" /><path d="M12 18V6" />
            </svg>
        ),
    },
    {
        title: "Design Thinking Practitioner",
        issuer: "IDEO",
        year: "2020",
        color: "#10B981",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
            </svg>
        ),
    },
    {
        title: "Accessibility in UX Design",
        issuer: "Deque University",
        year: "2023",
        color: "#F59E0B",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="m4.9 4.9 14.2 14.2" />
            </svg>
        ),
    },
    {
        title: "Product Strategy & Roadmap",
        issuer: "Product School",
        year: "2022",
        color: "#0A192F",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
        ),
    },
];

export default function EducationCerts() {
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
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="education" ref={sectionRef} className="py-[100px] px-6 md:px-12 bg-white relative overflow-hidden">
            <div className="max-w-[1200px] mx-auto">
                {/* Header */}
                <div className="mb-16">
                    <div className="scroll-reveal mb-4">
                        <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D4ED8]">Background</span>
                    </div>
                    <div className="scroll-reveal">
                        <h2 className="serif text-5xl md:text-6xl italic font-medium text-[#0A192F] leading-tight">
                            Education & Certifications
                        </h2>
                    </div>
                    <div className="mt-8 w-16 h-[1px] bg-[#1D4ED8]" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Education */}
                    <div>
                        <div className="scroll-reveal mb-8">
                            <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#94A3B8] mb-6">Education</h3>
                            {education.map((edu) => (
                                <div key={edu.degree} className="border border-black/8 bg-[#F8F9FB] p-7 relative overflow-hidden group hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-[#1D4ED8]" />
                                    <div className="pl-4">
                                        <div className="text-[10px] uppercase tracking-[0.2em] text-[#1D4ED8] font-bold mb-2">{edu.period}</div>
                                        <h4 className="font-bold text-[#0A192F] text-lg leading-snug mb-1">{edu.degree}</h4>
                                        <div className="text-sm font-medium text-[#475569] mb-3">{edu.institution}</div>
                                        <p className="text-sm text-[#64748B]">{edu.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div>
                        <div className="scroll-reveal mb-8">
                            <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#94A3B8] mb-6">Certifications</h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {certifications.map((cert, idx) => (
                                <div
                                    key={cert.title}
                                    className="scroll-reveal group p-5 border border-black/8 bg-white hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
                                    style={{ transitionDelay: `${idx * 60}ms` }}
                                >
                                    {/* Accent line on hover */}
                                    <div
                                        className="absolute top-0 left-0 w-0 h-[2px] group-hover:w-full transition-all duration-500"
                                        style={{ backgroundColor: cert.color }}
                                    />

                                    <div
                                        className="mb-3 w-8 h-8 flex items-center justify-center"
                                        style={{ color: cert.color }}
                                    >
                                        {cert.icon}
                                    </div>

                                    <div className="text-sm font-bold text-[#0A192F] leading-snug mb-1">{cert.title}</div>
                                    <div className="text-xs text-[#64748B]">{cert.issuer}</div>
                                    <div className="text-[10px] uppercase tracking-[0.15em] font-bold mt-2" style={{ color: cert.color }}>{cert.year}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

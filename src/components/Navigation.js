"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [scrollRotation, setScrollRotation] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollRotation(window.scrollY);
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    };

    const closeMenu = () => {
        setIsOpen(false);
        document.body.style.overflow = 'auto';
    };

    const navClasses = `fixed top-0 left-0 w-full z-[1002] px-6 py-4 md:px-12 md:py-6 transition-all duration-700 ease-[0.16,1,0.3,1] ${isScrolled
        ? 'py-3 md:py-4 bg-white/80 backdrop-blur-xl border-b border-black/5'
        : 'bg-transparent'
        }`;

    return (
        <>
            <nav id="main-nav" className={navClasses}>
                <div className="w-full flex justify-between items-center bg-transparent backdrop-blur-0">
                    {/* Logo Area */}
                    <div className="flex items-center gap-4 group cursor-pointer">
                        <div className="relative w-10 h-10 border border-black/10 flex items-center justify-center overflow-hidden rounded-full transition-all duration-500 group-hover:border-gold group-hover:bg-gold/5" style={{ transform: `rotate(${scrollRotation * 0.2}deg)` }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-black group-hover:text-gold transition-colors duration-300 group-hover:scale-110 animate-spin-multi transform">
                                <path d="M12 2v4" />
                                <path d="M12 18v4" />
                                <path d="M4.93 4.93l2.83 2.83" />
                                <path d="M16.24 16.24l2.83 2.83" />
                                <path d="M2 12h4" />
                                <path d="M18 12h4" />
                                <path d="M4.93 19.07l2.83-2.83" />
                                <path d="M16.24 7.76l2.83-2.83" />
                            </svg>
                        </div>
                        <span className="text-xs font-bold tracking-[0.25em] uppercase text-black/80 hidden sm:block group-hover:text-black transition-colors">
                            Dev Shrimali
                        </span>
                    </div>

                    {/* Actions Area */}
                    {/* Actions Area */}
                    <div className="flex items-center gap-8 md:gap-12">
                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            {['About', 'Skills', 'Work', 'Process', 'Experience', 'Contact'].map((item) => (
                                <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-bold uppercase tracking-[0.2em] text-black/60 hover:text-black transition-colors relative group">
                                    {item}
                                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
                                </a>
                            ))}

                            <a href="#" className="ml-4 px-5 py-2 border border-black/10 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-black hover:bg-black hover:text-white transition-all duration-300 flex items-center gap-2 group">
                                <span>Resume</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-0.5 transition-transform duration-300">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                    <polyline points="7 10 12 15 17 10" />
                                    <line x1="12" y1="15" x2="12" y2="3" />
                                </svg>
                            </a>
                        </div>

                        {/* Mobile Menu Trigger - Circular Magnetic Style */}
                        <div
                            className={`md:hidden relative w-10 h-10 flex items-center justify-center border border-black/10 rounded-full cursor-pointer transition-all duration-300 ${isOpen ? 'bg-black border-black' : 'bg-transparent'}`}
                            onClick={toggleMenu}
                            role="button"
                            tabIndex="0"
                            aria-label="Toggle menu"
                        >
                            <div className={`w-4 h-3 flex flex-col justify-between relative`}>
                                <span className={`w-full h-[1px] bg-current transition-all duration-300 ${isOpen ? 'bg-white rotate-45 translate-y-[5px]' : 'bg-black'}`}></span>
                                <span className={`w-full h-[1px] bg-current transition-all duration-300 ${isOpen ? 'bg-white -rotate-45 -translate-y-[6px]' : 'bg-black'}`}></span>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Overlay */}
            <div id="menu-overlay" className={isOpen ? 'active' : ''}>
                <div className="text-center space-y-6 flex flex-col items-center">
                    <Link href="#hero" className="menu-link serif italic block" data-text="Home" style={{ transitionDelay: '0.1s' }} onClick={closeMenu}>Home</Link>
                    <Link href="#about" className="menu-link serif italic block" data-text="About" style={{ transitionDelay: '0.15s' }} onClick={closeMenu}>About</Link>
                    <Link href="#skills" className="menu-link serif italic block" data-text="Skills" style={{ transitionDelay: '0.2s' }} onClick={closeMenu}>Skills</Link>
                    <Link href="#work" className="menu-link serif italic block" data-text="Work" style={{ transitionDelay: '0.25s' }} onClick={closeMenu}>Work</Link>
                    <Link href="#process" className="menu-link serif italic block" data-text="Process" style={{ transitionDelay: '0.3s' }} onClick={closeMenu}>Process</Link>
                    <Link href="#experience" className="menu-link serif italic block" data-text="Experience" style={{ transitionDelay: '0.35s' }} onClick={closeMenu}>Experience</Link>
                    <Link href="#contact" className="menu-link serif italic block" data-text="Contact" style={{ transitionDelay: '0.4s' }} onClick={closeMenu}>Contact</Link>
                </div>
                <div className="absolute bottom-20 flex gap-12 text-gold text-[10px] uppercase tracking-[0.3em]">
                    <a href="#" className="hover:text-white transition-colors cursor-pointer">Instagram</a>
                    <a href="#" className="hover:text-white transition-colors cursor-pointer">Behance</a>
                    <a href="#" className="hover:text-white transition-colors cursor-pointer">Twitter</a>
                </div>
            </div>
        </>
    );
}

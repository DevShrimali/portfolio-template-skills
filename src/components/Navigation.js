"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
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

    const navClasses = `fixed top-0 w-full z-[1002] px-6 sm:px-10 md:px-16 transition-all duration-500 ease-out ${isScrolled
        ? 'bg-obsidian/85 backdrop-blur-[20px] border-b border-gold/15 py-2 md:py-3'
        : 'bg-transparent py-4 md:py-6'
        }`;

    return (
        <>
            <nav id="main-nav" className={navClasses}>
                <div className="max-w-[1400px] mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 border border-gold flex items-center justify-center text-gold serif text-xl italic font-bold tracking-widest">D</div>
                        <span className="text-sm font-semibold tracking-[0.3em] uppercase opacity-90 hidden sm:block text-text-main">Dev Shrimali</span>
                    </div>

                    <div className="flex items-center gap-10">
                        <button className="hidden sm:flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold hover:text-white transition-colors cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Resume
                        </button>
                        <div
                            className={`menu-btn cursor-pointer group ${isOpen ? 'open' : ''}`}
                            id="menu-toggle"
                            onClick={toggleMenu}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleMenu(); }}
                            role="button"
                            tabIndex="0"
                            aria-label="Toggle navigation menu"
                            aria-expanded={isOpen}
                        >
                            <span className="line line-1"></span>
                            <span className="line line-2"></span>
                            <span className="line line-3"></span>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Overlay */}
            <div id="menu-overlay" className={isOpen ? 'active' : ''}>
                <div className="text-center space-y-6 flex flex-col items-center">
                    <Link href="#hero" className="menu-link serif italic block" data-text="Aethel" style={{ transitionDelay: '0.1s' }} onClick={closeMenu}>Aethel</Link>
                    <Link href="#about" className="menu-link serif italic block" data-text="Philosophy" style={{ transitionDelay: '0.2s' }} onClick={closeMenu}>Philosophy</Link>
                    <Link href="#" className="menu-link serif italic block" data-text="Chronicles" style={{ transitionDelay: '0.3s' }} onClick={closeMenu}>Chronicles</Link>
                    <Link href="#" className="menu-link serif italic block" data-text="Connection" style={{ transitionDelay: '0.4s' }} onClick={closeMenu}>Connection</Link>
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

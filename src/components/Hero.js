"use client";
import { useEffect, useRef, useState } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

// Floating Cursor Component
const FloatingCursor = ({ color, name, initialTop, initialLeft, delay, duration, gatheredDest, isGathered }) => (
    <div
        className={`absolute pointer-events-none z-50 transition-all duration-[4000ms] ease-in-out ${!isGathered ? 'animate-float-cursor' : ''}`}
        style={{
            top: isGathered ? gatheredDest.top : initialTop,
            left: isGathered ? gatheredDest.left : initialLeft,
            animationDelay: delay,
            animationDuration: duration
        }}
    >
        <svg width="60" height="60" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg relative z-20">
            <g>
                <path fillRule="evenodd" clipRule="evenodd" d="M28.6355 15.5813L14.0108 8.87001L17.4698 24.7135L21.6964 18.4558L28.6355 15.5813Z" fill={color} />
                <path d="M27.3848 15.5575L21.5049 17.994L21.3663 18.0517L21.2823 18.1757L17.709 23.4657L14.712 9.74208L27.3848 15.5575Z" stroke="white" strokeMiterlimit="16" />
            </g>
        </svg>
        <div
            className="absolute top-[40px] left-[48px] px-2 py-1.5 rounded-br-lg rounded-bl-lg rounded-tr-lg text-[12px] font-bold whitespace-nowrap text-white shadow-xl backdrop-blur-sm border border-white/20 z-10"
            style={{ backgroundColor: color }}
        >
            {name}
        </div>
    </div>
);

// Lottie Animation Component
const LottieAnimation = ({ scrolled }) => {
    return (
        <div className="scroll-reveal mb-10 opacity-0 animate-[fadeIn_1.2s_ease-out_forwards] flex justify-center">
            <div
                className="w-[26rem] h-[26rem] md:w-[34rem] md:h-[34rem] relative transition-transform duration-100 ease-out"
                style={{ transform: `scale(${1 + scrolled * 0.0005})` }}
            >
                <DotLottieReact
                    src="https://lottie.host/9b4f28c5-9093-4a73-93c4-d2ad152286ea/QVoTUkL3Xu.lottie"
                    loop
                    autoplay
                    style={{
                        height: '100%',
                        width: '100%',
                        filter: 'drop-shadow(0 0 40px rgba(212, 236, 215, 0.2))'
                    }}
                />
            </div>
        </div>
    );
};

export default function Hero() {
    const cardRef = useRef(null);
    const [scrolled, setScrolled] = useState(0);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!cardRef.current) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            const x = e.clientX;
            const y = e.clientY;

            // Subtle parallax for the main visual card
            const moveX = (x - window.innerWidth / 2) * 0.005;
            const moveY = (y - window.innerHeight / 2) * 0.005;

            cardRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
        };

        const handleScroll = () => {
            setScrolled(window.scrollY);
            if (!cardRef.current) return;
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            const scroll = window.scrollY;
            const img = cardRef.current.querySelector('.parallax-img-inner');
            if (img) {
                img.style.transform = `scale(${1 + scroll * 0.0001})`;
            }

            // Scroll reveal for elements
            const reveals = document.querySelectorAll('.scroll-reveal');
            reveals.forEach((element) => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;
                if (elementTop < windowHeight - 100) {
                    element.classList.add('active');
                }
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial check

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <main id="hero" className="min-h-screen flex flex-col items-center justify-center pt-32 px-8 text-center relative overflow-hidden bg-background text-text-main">

            {/* Floating Cursors Simulation - Gather on Scroll */}
            <FloatingCursor
                color="#8B5CF6"
                name="Empathize"
                initialTop="15%"
                initialLeft="5%"
                gatheredDest={{ top: '50%', left: '55%' }}
                isGathered={scrolled > 100}
                isHovered={false}
                delay="0s"
                duration="18s"
            />
            <FloatingCursor
                color="#3B82F6"
                name="Research"
                initialTop="45%"
                initialLeft="75%"
                gatheredDest={{ top: '80%', left: '35%' }}
                isGathered={scrolled > 100}
                isHovered={false}
                delay="2s"
                duration="20s"
            />
            <FloatingCursor
                color="#EC4899"
                name="UX Design"
                initialTop="40%"
                initialLeft="20%"
                gatheredDest={{ top: '65%', left: '42%' }}
                isGathered={scrolled > 100}
                isHovered={false}
                delay="5s"
                duration="16s"
            />
            <FloatingCursor
                color="#10B981"
                name="Prototype"
                initialTop="25%"
                initialLeft="75%"
                gatheredDest={{ top: '85%', left: '58%' }}
                isGathered={scrolled > 100}
                isHovered={false}
                delay="8s"
                duration="22s"
            />


            <div className="max-w-7xl mx-auto z-10 w-full flex flex-col items-center relative">



                {/* 2. Tagline - Uppercase & Spaced */}
                <div className="scroll-reveal mb-6 opacity-0 animate-[fadeIn_1s_ease-out_0.2s_forwards]">
                    <span className="text-gold/60 text-[11px] font-bold uppercase tracking-[0.25em]">
                        Senior UI/UX & HCI Designer • Google & IIT Certified
                    </span>
                </div>

                {/* 3. Main Heading - Large Serif */}
                <h1 className="scroll-reveal serif text-6xl md:text-8xl lg:text-[7rem] leading-[1] italic text-text-main font-medium opacity-0 animate-[slideUp_1s_ease-out_0.4s_forwards] max-w-6xl">
                    Crafting user-centric <br className="hidden md:block" /> digital experiences
                </h1>

                {/* Lottie Animation - Designer */}
                <LottieAnimation scrolled={scrolled} />


            </div>



            {/* Scroll Indicator */}
            <div className={`fixed bottom-10 right-10 z-20 transition-opacity duration-500 ${scrolled > 100 ? 'opacity-0' : 'opacity-100'}`}>
                <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center animate-bounce">
                    <div className="w-1 h-3 bg-gold/50 rounded-full"></div>
                </div>
            </div>

            {/* Background Accents - Decorative, hidden from screen readers */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                {/* Large Ambient Glows */}
                <div className="absolute -top-[20%] -left-[10%] w-[80vw] h-[80vw] rounded-full ambient-glow opacity-60 animate-blob mix-blend-screen"></div>
                <div className="absolute top-[40%] -right-[20%] w-[60vw] h-[60vw] rounded-full ambient-glow opacity-40 animate-blob animation-delay-4000 mix-blend-screen"></div>

                {/* Fluted Glass Pattern Overlay */}
                <div className="absolute inset-0 bg-glass-fluted opacity-30 mix-blend-overlay"></div>

                {/* Spotlight/Vignette */}
                <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 0%, rgba(8, 50, 32, 0.8) 100%) pointer-events-none"></div>
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mixed-blend-overlay pointer-events-none"></div>
        </main>
    );
}

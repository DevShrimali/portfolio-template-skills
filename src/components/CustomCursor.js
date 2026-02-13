"use client";
import { useEffect, useState } from 'react';

export default function CustomCursor() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [outlinePosition, setOutlinePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const moveCursor = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });

            // For the outline, we want a smoother, slightly delayed follow
            // We can use the animate API or just state updates. 
            // The original code used animate() for smooth transitions.
            // But simple state updates with CSS transition might be easier/cleaner here
            // or we stick to the JS animation loop for "lag".
            // Let's stick to the simplest React way first:
            // Actually, for performance, direct DOM manipulation is better for cursors.
        };

        const handleHover = () => setIsHovering(true);
        const handleLeave = () => setIsHovering(false);

        window.addEventListener('mousemove', moveCursor);

        // Add event listeners for hoverable elements
        const hoverables = document.querySelectorAll('button, a, .menu-btn, .cursor-pointer');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', handleHover);
            el.addEventListener('mouseleave', handleLeave);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            hoverables.forEach(el => {
                el.removeEventListener('mouseenter', handleHover);
                el.removeEventListener('mouseleave', handleLeave);
            });
        };
    }, []);

    // We'll use a ref for the outline to animate it smoothly without re-renders
    // triggering too often, but for now let's just use inline styles with the state
    // properly or direct DOM manipulation in useEffect.

    useEffect(() => {
        const dot = document.getElementById('cursor-dot');
        const outline = document.getElementById('cursor-outline');

        if (!dot || !outline) return;

        const animate = (e) => {
            const x = e.clientX;
            const y = e.clientY;

            dot.style.left = `${x}px`;
            dot.style.top = `${y}px`;

            outline.animate({
                left: `${x - 15}px`,
                top: `${y - 15}px`
            }, { duration: 500, fill: "forwards" });
        }

        window.addEventListener('mousemove', animate);
        return () => window.removeEventListener('mousemove', animate);
    }, []);

    useEffect(() => {
        const outline = document.getElementById('cursor-outline');
        if (!outline) return;

        if (isHovering) {
            outline.style.transform = 'scale(2.5)';
            outline.style.backgroundColor = 'rgba(197, 160, 89, 0.15)';
            outline.style.borderColor = 'rgba(197, 160, 89, 0.6)';
        } else {
            outline.style.transform = 'scale(1)';
            outline.style.backgroundColor = 'transparent';
            outline.style.borderColor = 'var(--gold)';
        }
    }, [isHovering]);

    // We need to re-attach listeners when DOM changes or route changes.
    // For now, simpler implementation:
    useEffect(() => {
        const addListeners = () => {
            const hoverables = document.querySelectorAll('button, a, .menu-btn, .cursor-pointer');
            hoverables.forEach(el => {
                el.addEventListener('mouseenter', () => setIsHovering(true));
                el.addEventListener('mouseleave', () => setIsHovering(false));
            });
        };
        addListeners();
        // A mutation observer might be overkill but good for dynamic content
        const observer = new MutationObserver(addListeners);
        observer.observe(document.body, { childList: true, subtree: true });
        return () => observer.disconnect();
    }, []);

    return (
        <>
            <div id="cursor-dot" className="fixed rounded-full pointer-events-none z-[2001]" style={{ width: '6px', height: '6px', backgroundColor: 'var(--gold)' }}></div>
            <div id="cursor-outline" className="fixed rounded-full pointer-events-none z-[2000] border border-gold" style={{ width: '30px', height: '30px', transition: 'transform 0.2s ease-out, background-color 0.2s, border-color 0.2s' }}></div>
        </>
    );
}

export default function About() {
    return (
        <section id="about" className="min-h-screen py-32 flex items-center justify-center px-8 bg-charcoal/30">
            <div className="max-w-3xl text-center">
                <span className="scroll-reveal serif text-gold text-4xl italic block mb-12">"True luxury is felt, not seen."</span>
                <div className="scroll-reveal space-y-8 text-gray-400 font-light text-xl">
                    <p>Aethelgard was born from the desire to escape the noise of modern digital clutter. We embrace the void to find clarity, using obsidian-grade precision to craft experiences that resonate across generations.</p>
                    <div className="flex justify-center pt-10">
                        <div className="w-[1px] h-24 bg-gradient-to-b from-gold to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

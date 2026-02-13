export default function About() {
    return (
        <section id="about" className="min-h-screen py-32 flex items-center justify-center px-8 bg-charcoal/30">
            <div className="max-w-3xl text-center">
                <span className="scroll-reveal serif text-gold text-4xl italic block mb-12">About Me</span>
                <div className="scroll-reveal space-y-8 text-gray-400 font-light text-xl">
                    <p>I'm a Senior UI/UX & HCI Designer with a passion for creating meaningful digital experiences. With over 8 years of experience in the design industry, I've worked with leading brands to craft intuitive interfaces that balance aesthetics with functionality.</p>
                    <div className="flex justify-center pt-10">
                        <div className="w-[1px] h-24 bg-gradient-to-b from-gold to-transparent"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

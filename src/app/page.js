"use client";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Experience from "@/components/Experience";
import Testimonials from "@/components/Testimonials";
import EducationCerts from "@/components/EducationCerts";
import Insights from "@/components/Insights";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Work />
      <Process />
      <Experience />
      <Testimonials />
      <EducationCerts />
      <Insights />
      <Contact />
      <Footer />
    </>
  );
}

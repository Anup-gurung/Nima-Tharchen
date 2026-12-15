'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function CareerStatement() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        section.querySelectorAll('.reflection-reveal'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#143326] py-20 text-[#F9F7F2] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={portfolioData.careerStatement.label}
          heading={portfolioData.careerStatement.heading}
          dark
          align="center"
          className="max-w-3xl"
        />

        <div className="mx-auto mt-10 max-w-[64ch] space-y-6 border-t border-b border-[#F9F7F2]/15 py-10 text-center">
          {portfolioData.careerStatement.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="reflection-reveal text-base leading-[1.8] tracking-[0.01em] text-[#E4EAE6] sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <p className="reflection-reveal mt-8 text-center font-serif text-sm tracking-wide italic text-[#C49E66]">
          {portfolioData.identity.name} · {portfolioData.identity.statusLabel}
        </p>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function TeachingPhilosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        section.querySelector('.philosophy-statement-block'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.philosophy-statement-block'),
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll('.philosophy-pillar'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.philosophy-pillars-grid'),
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="teaching"
      ref={sectionRef}
      className="border-t border-[#DFD9CD] bg-[#F9F7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label={portfolioData.philosophy.label}
          heading={portfolioData.philosophy.heading}
          className="max-w-3xl"
        />

        {/* Editorial Teaching Philosophy Statement (Top/Bottom Hairline Rules, Zero Left Accent Bars) */}
        <div className="philosophy-statement-block my-12 border-t border-b border-[#DFD9CD] py-10 sm:my-14 sm:py-12">
          <p className="mb-4 text-xs font-medium tracking-[0.18em] text-[#7B5D32] uppercase">
            {portfolioData.philosophy.statementLabel}
          </p>
          <p className="max-w-4xl font-serif text-2xl leading-[1.4] font-normal italic text-[#143326] sm:text-3xl lg:text-[2.125rem]">
            &ldquo;{portfolioData.philosophy.statement}&rdquo;
          </p>
        </div>

        {/* Four Philosophy Pillars */}
        <div className="philosophy-pillars-grid grid grid-cols-1 gap-6 md:grid-cols-2">
          {portfolioData.philosophy.pillars.map((pillar) => (
            <article
              key={pillar.index}
              className="philosophy-pillar rounded-xl border border-[#DFD9CD] bg-[#F1EDE4]/60 p-7 transition-colors duration-200 hover:border-[#9A7542]/70 hover:bg-[#F1EDE4] sm:p-8"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="font-serif text-lg font-semibold text-[#9A7542] tabular-nums">
                  {pillar.index}
                </span>
                <span className="h-px flex-1 bg-[#DFD9CD]" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-medium text-[#143326] sm:text-2xl">
                {pillar.title}
              </h3>
              <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-[#2B3730] sm:text-base">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

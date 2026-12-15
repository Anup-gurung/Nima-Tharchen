'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        section.querySelectorAll('.about-prose-item'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.about-prose-group'),
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelectorAll('.about-card'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.about-cards-grid'),
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-t border-[#DFD9CD] bg-[#F1EDE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              label={portfolioData.about.label}
              heading={portfolioData.about.heading}
            />
          </div>

          <div className="about-prose-group flex flex-col justify-center space-y-5 lg:col-span-7">
            {portfolioData.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`about-prose-item max-w-[65ch] text-base leading-[1.75] text-[#2B3730] sm:text-[1.0625rem] ${
                  index === 0
                    ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#143326]'
                    : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Three Highlight Cards */}
        <div className="about-cards-grid mt-14 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-16">
          {portfolioData.about.highlights.map((card) => (
            <article
              key={card.index}
              className="about-card group flex flex-col justify-between rounded-xl border border-[#DFD9CD] bg-[#F9F7F2] p-7 transition-colors duration-200 hover:border-[#9A7542]/60"
            >
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-[#DFD9CD] pb-4">
                  <span className="font-serif text-xl font-semibold text-[#9A7542] tabular-nums">
                    {card.index}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#143326]/30 transition-colors duration-200 group-hover:bg-[#9A7542]" />
                </div>
                <h3 className="font-serif text-xl font-medium text-[#143326]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#546059] sm:text-[0.9375rem]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

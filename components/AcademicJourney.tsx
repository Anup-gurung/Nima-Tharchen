'use client';

import { useEffect, useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function AcademicJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: section.querySelector('.timeline-track-container'),
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: true,
            },
          }
        );
      }

      const items = section.querySelectorAll('.academic-milestone');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="border-t border-[#DFD9CD] bg-[#F9F7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                label={portfolioData.academicJourney.label}
                heading={portfolioData.academicJourney.heading}
              />
              <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#546059]">
                Each stage of formal study shaped the pedagogical understanding and subject mastery
                that anchor his classroom practice today.
              </p>
            </div>
          </div>

          {/* Vertical Academic Timeline */}
          <div className="timeline-track-container relative pl-8 sm:pl-12 lg:col-span-7">
            {/* Background guide line */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-px bg-[#DFD9CD] sm:left-4"
            />
            {/* GSAP scroll-drawn line */}
            <div
              ref={lineRef}
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-3 w-[1.5px] bg-[#143326] will-change-transform sm:left-4"
            />

            <div className="space-y-10">
              {portfolioData.academicJourney.milestones.map((milestone) => (
                <article
                  key={milestone.id}
                  className="academic-milestone group relative rounded-xl border border-[#DFD9CD] bg-[#F1EDE4]/55 p-6 transition-colors duration-200 hover:border-[#9A7542]/70 hover:bg-[#F1EDE4] sm:p-8"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className="absolute top-8 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border border-[#143326] bg-[#F9F7F2] transition-colors duration-200 group-hover:border-[#9A7542] group-hover:bg-[#9A7542] sm:-left-[39px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#143326] group-hover:bg-[#F9F7F2]" />
                  </span>

                  {/* Clean Unboxed Metadata Header */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium tracking-[0.14em] text-[#7B5D32] uppercase">
                    <span className="tabular-nums">
                      {milestone.index} · {milestone.stage}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#546059]">
                      <GraduationCap className="h-3.5 w-3.5 text-[#9A7542]" aria-hidden="true" />
                      <span>{milestone.qualification}</span>
                    </span>
                  </div>

                  {/* Institution Name with subtle hover underline */}
                  <h3 className="inline-block font-serif text-xl font-medium text-[#143326] sm:text-2xl">
                    <span className="bg-gradient-to-r from-[#9A7542] to-[#9A7542] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                      {milestone.institution}
                    </span>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#2B3730] sm:text-base">
                    {milestone.description}
                  </p>

                  {/* Optional verified metadata rows (rendered only when populated in data/portfolio.ts) */}
                  {(milestone.year || milestone.specialization) && (
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#DFD9CD] pt-3 text-xs text-[#546059]">
                      {milestone.year && <span className="tabular-nums">{milestone.year}</span>}
                      {milestone.specialization && <span>{milestone.specialization}</span>}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

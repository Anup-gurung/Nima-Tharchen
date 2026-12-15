'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedChapter, setSelectedChapter] = useState<'all' | 'secondary-teacher' | 'lecturer-sce'>('all');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        section.querySelectorAll('.experience-chapter'),
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.experience-stage-grid'),
            start: 'top 82%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-t border-[#DFD9CD] bg-[#F1EDE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            label={portfolioData.experience.label}
            heading={portfolioData.experience.heading}
            className="max-w-3xl"
          />

          {/* Interactive Chapter Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter career chapters"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#DFD9CD] bg-[#F9F7F2] p-1 shrink-0"
          >
            {[
              { id: 'all' as const, label: 'Both Chapters' },
              { id: 'secondary-teacher' as const, label: 'Chapter 01' },
              { id: 'lecturer-sce' as const, label: 'Chapter 02' },
            ].map((tab) => {
              const active = selectedChapter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedChapter(tab.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#143326] ${
                    active
                      ? 'bg-[#143326] text-[#F9F7F2]'
                      : 'text-[#546059] hover:text-[#143326]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Career Progression Bridge */}
        <div className="mt-10 flex flex-col gap-3 rounded-xl border border-[#DFD9CD] bg-[#F9F7F2] px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3 text-sm font-medium text-[#143326]">
            <span className="font-serif text-base text-[#7B5D32]">01</span>
            <span>Secondary Education (11 Years)</span>
          </div>
          <div className="hidden h-px flex-1 bg-[#DFD9CD] sm:mx-4 sm:block" aria-hidden="true" />
          <div className="flex items-center gap-2 text-xs font-medium tracking-[0.12em] text-[#7B5D32] uppercase">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Transition to Higher Education</span>
          </div>
          <div className="hidden h-px flex-1 bg-[#DFD9CD] sm:mx-4 sm:block" aria-hidden="true" />
          <div className="flex items-center gap-3 text-sm font-medium text-[#143326]">
            <span className="font-serif text-base text-[#7B5D32]">02</span>
            <span>Lecturer, Samtse College of Education</span>
          </div>
        </div>

        {/* Two-Stage Editorial Timeline */}
        <div className="experience-stage-grid mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {portfolioData.experience.milestones.map((milestone) => {
            const isHighlighted =
              selectedChapter === 'all' || selectedChapter === milestone.id;

            return (
              <motion.article
                key={milestone.id}
                layout
                animate={{
                  opacity: isHighlighted ? 1 : 0.45,
                  scale: isHighlighted ? 1 : 0.99,
                }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`experience-chapter flex flex-col justify-between rounded-xl border p-7 sm:p-9 ${
                  milestone.id === 'lecturer-sce'
                    ? 'border-[#143326]/30 bg-[#143326] text-[#F9F7F2]'
                    : 'border-[#DFD9CD] bg-[#F9F7F2] text-[#1A211D]'
                }`}
              >
                <div>
                  <div
                    className={`mb-6 flex flex-wrap items-center justify-between gap-2 border-b pb-4 text-xs font-medium tracking-[0.16em] uppercase ${
                      milestone.id === 'lecturer-sce'
                        ? 'border-[#F9F7F2]/15 text-[#C49E66]'
                        : 'border-[#DFD9CD] text-[#7B5D32]'
                    }`}
                  >
                    <span>{milestone.chapter}</span>
                    <span className="tabular-nums">{milestone.durationOrRole}</span>
                  </div>

                  <h3
                    className={`font-serif text-2xl font-medium sm:text-3xl ${
                      milestone.id === 'lecturer-sce' ? 'text-[#F9F7F2]' : 'text-[#143326]'
                    }`}
                  >
                    {milestone.position}
                  </h3>

                  <p
                    className={`mt-1.5 text-sm font-medium ${
                      milestone.id === 'lecturer-sce' ? 'text-[#D6DFD9]' : 'text-[#546059]'
                    }`}
                  >
                    {milestone.sectorOrInstitution}
                  </p>

                  <div className="mt-6 space-y-4">
                    {milestone.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className={`text-sm leading-relaxed sm:text-base ${
                          milestone.id === 'lecturer-sce' ? 'text-[#E7ECE9]' : 'text-[#2B3730]'
                        }`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {milestone.highlights && milestone.highlights.length > 0 && (
                  <div className="mt-8 border-t border-[#DFD9CD] pt-6">
                    <h4 className="mb-3 text-xs font-medium tracking-[0.16em] text-[#7B5D32] uppercase">
                      Key Contributions
                    </h4>
                    <ul className="space-y-2.5">
                      {milestone.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#2B3730]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7542]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {milestone.id === 'lecturer-sce' && (
                  <div className="mt-8 flex items-center justify-between border-t border-[#F9F7F2]/15 pt-5 text-xs tracking-wide text-[#D6DFD9]">
                    <span>Current Academic Appointment</span>
                    <span className="font-medium text-[#C49E66]">B.Ed. Arts Programme</span>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

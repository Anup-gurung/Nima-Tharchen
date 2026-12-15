'use client';

import { useEffect, useRef } from 'react';
import { CircleDot, Compass, Disc, Shield, Target } from 'lucide-react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData, type SportInterest } from '@/data/portfolio';
import { portfolioAssets } from '@/lib/assets';
import EditorialImage from './EditorialImage';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const sportIconMap = {
  compass: Compass,
  'circle-dot': CircleDot,
  disc: Disc,
  target: Target,
  shield: Shield,
};

function TableTennisEditorialVisual() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#143326] p-6 text-[#F9F7F2] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
      {/* Architectural table tennis court lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded border border-[#F9F7F2]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 bottom-4 left-1/2 w-px -translate-x-1/2 bg-[#F9F7F2]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 left-4 top-1/2 h-[2px] -translate-y-1/2 border-t border-dashed border-[#C49E66]/70"
      />
      {/* Stylized ball silhouette using pure CSS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 h-7 w-7 rounded-full border border-[#C49E66]/60 bg-[#F9F7F2]/90"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-medium tracking-[0.18em] text-[#C49E66] uppercase">
        <span>Focus &amp; Reflexes</span>
        <span>03</span>
      </div>
      <div className="relative z-10">
        <span className="font-serif text-xl italic text-[#F9F7F2]/90">Precision in Motion</span>
      </div>
    </div>
  );
}

function SportCard({ sport, isFeatured }: { sport: SportInterest; isFeatured: boolean }) {
  const IconComponent = sportIconMap[sport.iconName];
  const imageSrc = sport.imageKey ? portfolioAssets.sports[sport.imageKey] : null;
  const isDarkCard = sport.id === 'taekwondo' || sport.id === 'football';

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`sport-card group flex flex-col overflow-hidden rounded-xl border transition-colors duration-200 ${
        isFeatured ? 'lg:col-span-3' : 'lg:col-span-2'
      } ${
        isDarkCard
          ? 'border-[#143326]/25 bg-[#143326] text-[#F9F7F2]'
          : 'border-[#DFD9CD] bg-[#F1EDE4]/65 text-[#1A211D] hover:border-[#9A7542]/70'
      }`}
    >
      {/* Visual Area */}
      <div className={`relative w-full overflow-hidden ${isFeatured ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        {imageSrc ? (
          <EditorialImage
            src={imageSrc}
            alt={`${sport.name} — personal sporting interest of Nima Tharchen`}
            fallbackTitle={sport.name}
            sizes={isFeatured ? '(max-width: 1024px) 100vw, 50vw' : '(max-width: 1024px) 100vw, 33vw'}
            className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <TableTennisEditorialVisual />
        )}
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className={`text-xs font-medium tracking-[0.14em] uppercase ${
                isDarkCard ? 'text-[#C49E66]' : 'text-[#7B5D32]'
              }`}
            >
              {sport.emphasis}
            </span>
            <IconComponent
              className={`h-4 w-4 shrink-0 ${
                isDarkCard ? 'text-[#C49E66]' : 'text-[#143326]'
              }`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>

          <h3
            className={`font-serif text-xl font-medium sm:text-2xl ${
              isDarkCard ? 'text-[#F9F7F2]' : 'text-[#143326]'
            }`}
          >
            {sport.name}
          </h3>

          <p
            className={`mt-2.5 text-sm leading-relaxed sm:text-[0.9375rem] ${
              isDarkCard ? 'text-[#DFE6E1]' : 'text-[#2B3730]'
            }`}
          >
            {sport.description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function SportsInterests() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        section.querySelectorAll('.sport-card'),
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.sports-editorial-grid'),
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
      id="interests"
      ref={sectionRef}
      className="border-t border-[#DFD9CD] bg-[#F9F7F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <SectionHeading
              label={portfolioData.sportsInterests.label}
              heading={portfolioData.sportsInterests.heading}
            />
          </div>
          <div className="lg:col-span-6">
            <p className="max-w-[58ch] text-base leading-relaxed text-[#2B3730]">
              {portfolioData.sportsInterests.introduction}
            </p>
          </div>
        </div>

        {/* Asymmetrical 2-over-3 Editorial Grid on Desktop, 2-Col Tablet, 1-Col Mobile */}
        <div className="sports-editorial-grid mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {portfolioData.sportsInterests.sports.map((sport, idx) => (
            <SportCard key={sport.id} sport={sport} isFeatured={idx < 2} />
          ))}
        </div>

        {/* Closing Statement */}
        <div className="mt-14 border-t border-[#DFD9CD] pt-8 text-center">
          <p className="mx-auto max-w-2xl font-serif text-xl italic text-[#143326] sm:text-2xl">
            &ldquo;{portfolioData.sportsInterests.closingStatement}&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}

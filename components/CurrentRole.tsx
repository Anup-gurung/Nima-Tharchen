'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import { portfolioAssets } from '@/lib/assets';
import EditorialImage from './EditorialImage';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function CurrentRole() {
  const sectionRef = useRef<HTMLElement>(null);
  const campusImgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        section.querySelectorAll('.current-role-reveal'),
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );
    });

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      if (campusImgRef.current) {
        gsap.fromTo(
          campusImgRef.current,
          { yPercent: -5, scale: 1.07 },
          {
            yPercent: 5,
            scale: 1.07,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-[#DFD9CD] bg-[#F1EDE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Institution Campus Visual */}
          <div className="current-role-reveal lg:col-span-6">
            <figure className="group flex h-full flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DFD9CD] bg-[#EBE6DC] lg:aspect-auto lg:h-full lg:min-h-[420px]">
                <div ref={campusImgRef} className="relative h-full w-full">
                  <EditorialImage
                    src={portfolioAssets.campus}
                    alt="Samtse College of Education campus surrounded by green foothills in Samtse, Bhutan"
                    fallbackTitle="Samtse College of Education"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-[#546059]">
                <span className="font-serif italic">Samtse College of Education</span>
                <span>Samtse, Bhutan</span>
              </figcaption>
            </figure>
          </div>

          {/* Right: Institutional Role Details */}
          <div className="flex flex-col justify-between py-2 lg:col-span-6">
            <div>
              <SectionHeading
                label={portfolioData.currentRole.label}
                heading={portfolioData.currentRole.heading}
              />

              <p className="current-role-reveal mt-6 max-w-[58ch] text-base leading-relaxed text-[#2B3730] sm:text-lg">
                {portfolioData.currentRole.description}
              </p>
            </div>

            {/* Museum-grade Definition List Metadata */}
            <dl className="current-role-reveal mt-10 divide-y divide-[#DFD9CD] border-t border-b border-[#DFD9CD]">
              {portfolioData.currentRole.details.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-baseline"
                >
                  <dt className="text-xs font-medium tracking-[0.16em] text-[#7B5D32] uppercase">
                    {item.label}
                  </dt>
                  <dd className="font-serif text-base font-medium text-[#143326] sm:text-lg">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

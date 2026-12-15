'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Check, Download, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import { portfolioAssets } from '@/lib/assets';
import EditorialImage from './EditorialImage';
import AnimatedText from './AnimatedText';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLDivElement>(null);
  const [cvDownloaded, setCvDownloaded] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // Staggered intro & button reveal
      gsap.fromTo(
        section.querySelectorAll('.hero-stagger'),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.35,
          ease: 'power3.out',
        }
      );

      // Clip-path portrait reveal
      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.1,
            delay: 0.15,
            ease: 'power3.inOut',
          }
        );
      }

      // Subtle decorative accent motion
      gsap.to(section.querySelectorAll('.hero-ornament'), {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      if (portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { yPercent: -4, scale: 1.06 },
          {
            yPercent: 4,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const handleExploreJourney = () => {
    const target = document.getElementById('journey');
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  const handleCvDownload = () => {
    setCvDownloaded(true);
    window.setTimeout(() => setCvDownloaded(false), 3000);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F9F7F2] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle editorial architectural line */}
      <div
        aria-hidden="true"
        className="hero-ornament pointer-events-none absolute top-12 right-8 hidden h-48 w-48 rounded-full border border-[#9A7542]/15 lg:block"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Identity & Availability Metadata Line (Unboxed, Zero Pills) */}
        <div className="hero-stagger mb-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#DFD9CD] pb-4 text-xs font-medium tracking-wide text-[#546059] sm:text-sm">
          <span className="font-semibold text-[#143326] uppercase tracking-[0.14em]">
            {portfolioData.identity.subtitle}
          </span>
          <span aria-hidden="true" className="text-[#9A7542]">
            ·
          </span>
          <span>{portfolioData.identity.statusLabel}</span>
          <span aria-hidden="true" className="text-[#9A7542]">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#143326]">
            <MapPin className="h-3.5 w-3.5 text-[#9A7542]" aria-hidden="true" />
            <span>{portfolioData.identity.location}</span>
          </span>
        </div>

        {/* Hero 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Typography & Introduction */}
          <div className="flex flex-col justify-between py-2 lg:col-span-7">
            <div>
              <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.08] font-medium tracking-tight text-[#143326]">
                <AnimatedText
                  text={portfolioData.hero.headingLine1}
                  as="span"
                  triggerOnScroll={false}
                  delay={0.05}
                  className="block"
                />
                <AnimatedText
                  text={portfolioData.hero.headingLine2}
                  as="span"
                  triggerOnScroll={false}
                  delay={0.2}
                  className="block text-[#7B5D32] italic"
                />
              </h1>

              <p className="hero-stagger mt-7 max-w-[58ch] text-lg leading-relaxed font-normal text-[#1A211D] sm:text-xl">
                {portfolioData.hero.introduction}
              </p>

              <p className="hero-stagger mt-4 max-w-[60ch] text-base leading-relaxed text-[#546059]">
                {portfolioData.hero.supportingText}
              </p>

              {/* CTA Buttons */}
              <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  onClick={handleExploreJourney}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#143326] px-6 py-3 text-sm font-medium text-[#F9F7F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E4735] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143326]"
                >
                  <span>{portfolioData.hero.primaryCta}</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.button>

                <motion.a
                  href={portfolioData.identity.cvPath}
                  download={portfolioData.identity.cvFileName}
                  onClick={handleCvDownload}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#143326]/25 bg-transparent px-6 py-3 text-sm font-medium text-[#143326] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#143326] hover:bg-[#F1EDE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143326]"
                >
                  {cvDownloaded ? (
                    <>
                      <Check className="h-4 w-4 text-[#143326]" aria-hidden="true" />
                      <span>CV Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 text-[#9A7542]" aria-hidden="true" />
                      <span>{portfolioData.hero.secondaryCta}</span>
                    </>
                  )}
                </motion.a>
              </div>
            </div>

            {/* Subtle Experience Callout at bottom of left column */}
            <div className="hero-stagger mt-10 flex items-baseline gap-4 border-t border-[#DFD9CD] pt-6">
              <span className="font-serif text-3xl font-semibold text-[#143326] tabular-nums sm:text-4xl">
                {portfolioData.identity.experienceYears}
              </span>
              <span className="text-xs font-medium tracking-[0.16em] text-[#546059] uppercase">
                {portfolioData.identity.experienceSubtitle}
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Portrait */}
          <div className="lg:col-span-5">
            <figure className="group flex h-full flex-col">
              <div
                ref={portraitWrapRef}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#DFD9CD] bg-[#EBE6DC] lg:aspect-auto lg:h-full lg:min-h-[500px]"
              >
                <div ref={portraitImgRef} className="relative h-full w-full">
                  <EditorialImage
                    src={portfolioAssets.portrait}
                    alt="Portrait of Nima Tharchen, Lecturer at Samtse College of Education, Bhutan"
                    fallbackTitle="Nima Tharchen"
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-xs text-[#546059]">
                <span className="font-serif italic">Nima Tharchen</span>
                <span>Samtse College of Education, Bhutan</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Academic Summary Strip */}
        <div className="hero-stagger mt-12 grid grid-cols-1 gap-6 border-t border-b border-[#DFD9CD] py-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {portfolioData.hero.metricsStrip.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="text-xs font-medium tracking-[0.15em] text-[#7B5D32] uppercase">
                {item.label}
              </span>
              <span className="text-sm font-medium text-[#143326] tabular-nums sm:text-base">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SectionHeadingProps {
  label: string;
  heading: string;
  dark?: boolean;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  label,
  heading,
  dark = false,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        el.querySelectorAll('.heading-reveal-item'),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const isCenter = align === 'center';

  return (
    <div
      ref={wrapperRef}
      className={`${isCenter ? 'mx-auto text-center' : ''} ${className}`}
    >
      <div
        className={`heading-reveal-item mb-4 flex items-center gap-3 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span
          className={`h-px w-8 ${dark ? 'bg-[#C49E66]' : 'bg-[#9A7542]'}`}
          aria-hidden="true"
        />
        <span
          className={`text-xs font-medium tracking-[0.2em] uppercase ${
            dark ? 'text-[#C49E66]' : 'text-[#7B5D32]'
          }`}
        >
          {label}
        </span>
      </div>
      <h2
        className={`heading-reveal-item font-serif text-3xl leading-[1.16] font-medium tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-[#F9F7F2] tracking-[0.005em]' : 'text-[#143326]'
        }`}
      >
        {heading}
      </h2>
    </div>
  );
}

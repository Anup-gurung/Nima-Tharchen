'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  triggerOnScroll?: boolean;
  delay?: number;
  stagger?: number;
}

export default function AnimatedText({
  text,
  as: Tag = 'h2',
  className = '',
  triggerOnScroll = true,
  delay = 0,
  stagger = 0.045,
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const words = el.querySelectorAll('.animated-word-inner');
      if (!words.length) return;

      const animConfig: gsap.TweenVars = {
        y: '0%',
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        stagger,
        delay,
      };

      if (triggerOnScroll) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: 'top 86%',
          once: true,
        };
      }

      gsap.fromTo(
        words,
        { y: '108%', opacity: 0 },
        animConfig
      );
    });

    return () => mm.revert();
  }, [delay, stagger, triggerOnScroll]);

  const words = text.split(' ');

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={`text-balance ${className}`}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <span className="animated-word-inner inline-block will-change-transform">
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}

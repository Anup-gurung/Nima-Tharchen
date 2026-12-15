'use client';

import { ArrowUp } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-[#DFD9CD] bg-[#0F271D] py-14 text-[#F9F7F2]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F9F7F2]/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-2xl font-medium tracking-tight text-[#F9F7F2]">
              {portfolioData.footer.name}
            </p>
            <p className="mt-1 text-xs font-medium tracking-[0.16em] text-[#C49E66] uppercase">
              {portfolioData.footer.role}
            </p>
            <p className="mt-2 text-sm text-[#CBD6CF]">
              {portfolioData.footer.institution}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="font-serif text-lg italic text-[#F9F7F2]/90">
              &ldquo;{portfolioData.footer.motto}&rdquo;
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#F9F7F2]/20 px-4 py-2 text-xs font-medium text-[#F9F7F2] transition-colors hover:border-[#C49E66] hover:text-[#C49E66] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49E66]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 text-xs text-[#9FB0A6] sm:flex-row sm:items-center">
          <p>Nima Tharchen · Academic Portfolio</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
            {portfolioData.navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-[#F9F7F2]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { Building2, CheckCircle2, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        section.querySelectorAll('.contact-reveal'),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const { email, phone, linkedin, institution, location } = portfolioData.contact.info;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please complete your name, email address, and message.');
      return;
    }
    setErrorMsg('');

    if (email) {
      const mailSubject = encodeURIComponent(subject.trim() || `Academic Inquiry from ${senderName}`);
      const mailBody = encodeURIComponent(`${message}\n\n— ${senderName} (${senderEmail})`);
      window.location.href = `mailto:${email}?subject=${mailSubject}&body=${mailBody}`;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setSenderName('');
    setSenderEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-[#DFD9CD] bg-[#F1EDE4] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading & Supplied Contact Details */}
          <div className="lg:col-span-5">
            <SectionHeading
              label="Contact"
              heading={portfolioData.contact.heading}
            />

            <p className="contact-reveal mt-5 max-w-[46ch] text-base leading-relaxed text-[#2B3730]">
              {portfolioData.contact.supportingText}
            </p>

            {/* Contact Details List — Displays only supplied information without inventing fake records */}
            <dl className="contact-reveal mt-10 divide-y divide-[#DFD9CD] border-t border-b border-[#DFD9CD]">
              <div className="flex items-start gap-4 py-4">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7542]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium tracking-[0.14em] text-[#7B5D32] uppercase">
                    Institution
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#143326] sm:text-base">
                    {institution}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7542]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium tracking-[0.14em] text-[#7B5D32] uppercase">
                    Location
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#143326] sm:text-base">
                    {location}
                  </dd>
                </div>
              </div>

              {email && (
                <div className="flex items-start gap-4 py-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7542]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-[0.14em] text-[#7B5D32] uppercase">
                      Email Address
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#143326] sm:text-base">
                      <a
                        href={`mailto:${email}`}
                        className="underline decoration-[#9A7542]/50 underline-offset-4 hover:decoration-[#143326]"
                      >
                        {email}
                      </a>
                    </dd>
                  </div>
                </div>
              )}

              {phone && (
                <div className="flex items-start gap-4 py-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7542]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-[0.14em] text-[#7B5D32] uppercase">
                      Phone Number
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#143326] tabular-nums sm:text-base">
                      <a
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="underline decoration-[#9A7542]/50 underline-offset-4 hover:decoration-[#143326]"
                      >
                        {phone}
                      </a>
                    </dd>
                  </div>
                </div>
              )}

              {linkedin && (
                <div className="flex items-start gap-4 py-4">
                  <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7542]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium tracking-[0.14em] text-[#7B5D32] uppercase">
                      LinkedIn Profile
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#143326] sm:text-base">
                      <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#9A7542]/50 underline-offset-4 hover:decoration-[#143326]"
                      >
                        View LinkedIn Profile
                      </a>
                    </dd>
                  </div>
                </div>
              )}
            </dl>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="contact-reveal lg:col-span-7">
            <div className="rounded-xl border border-[#DFD9CD] bg-[#F9F7F2] p-7 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-start py-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#143326] text-[#F9F7F2]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#143326]">
                    Message prepared for Nima Tharchen
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-[#546059] sm:text-base">
                    Thank you, {senderName}. Your academic inquiry regarding{' '}
                    <span className="font-medium text-[#143326]">
                      {subject.trim() || 'educational collaboration'}
                    </span>{' '}
                    has been recorded.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 min-h-[44px] rounded-lg border border-[#143326]/25 px-5 py-2.5 text-sm font-medium text-[#143326] transition-colors hover:bg-[#F1EDE4]"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#DFD9CD] pb-4">
                    <h3 className="font-serif text-xl font-medium text-[#143326] sm:text-2xl">
                      Send an Academic Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-[#546059]">
                      For scholarly dialogue, teaching collaboration, or institutional correspondence.
                    </p>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#9A3412]/30 bg-[#9A3412]/5 px-4 py-2.5 text-sm text-[#9A3412]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium tracking-[0.12em] text-[#546059] uppercase"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Full name"
                        className="w-full rounded-lg border border-[#DFD9CD] bg-white px-4 py-2.5 text-sm text-[#1A211D] placeholder:text-[#8E9691] focus:border-[#143326] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium tracking-[0.12em] text-[#546059] uppercase"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@institution.edu"
                        className="w-full rounded-lg border border-[#DFD9CD] bg-white px-4 py-2.5 text-sm text-[#1A211D] placeholder:text-[#8E9691] focus:border-[#143326] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-medium tracking-[0.12em] text-[#546059] uppercase"
                    >
                      Topic
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Academic collaboration, B.Ed. Arts inquiry, or discussion"
                      className="w-full rounded-lg border border-[#DFD9CD] bg-white px-4 py-2.5 text-sm text-[#1A211D] placeholder:text-[#8E9691] focus:border-[#143326] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium tracking-[0.12em] text-[#546059] uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      className="w-full resize-y rounded-lg border border-[#DFD9CD] bg-white px-4 py-2.5 text-sm text-[#1A211D] placeholder:text-[#8E9691] focus:border-[#143326] focus:outline-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#143326] px-6 py-3 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#1E4735] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143326]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

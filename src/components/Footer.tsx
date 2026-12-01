'use client';

import React from 'react';
import Link from 'next/link';
import { PORTFOLIO } from '@/data/portfolio';
import { Github, LinkedIn, Twitter, Mail } from './Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-(--glass-border) bg-(--glass-bg) backdrop-blur-md text-(--ink) py-10">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* Left */}
          <p className="text-[14px] font-medium text-(--ink-2)">
            Tushar Jain · CSBS @ BMSCE, Bengaluru
          </p>

          {/* Center */}
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-(--ink-2)">
            <Link href="/work" className="hover:text-(--accent) transition-colors">
              Work
            </Link>
            <Link href="/research" className="hover:text-(--accent) transition-colors">
              Research
            </Link>
            <Link href="/about" className="hover:text-(--accent) transition-colors">
              About
            </Link>
            <a
              href={PORTFOLIO.profile.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-(--accent) transition-colors"
            >
              Resume
            </a>
            <Link href="/contact" className="hover:text-(--accent) transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PORTFOLIO.profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-11 h-11 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-[8px] border border-(--border) text-(--ink-2) hover:text-(--accent) hover:border-(--accent) transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO.profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-11 h-11 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-[8px] border border-(--border) text-(--ink-2) hover:text-(--accent) hover:border-(--accent) transition-colors"
            >
              <LinkedIn className="w-4 h-4" />
            </a>
            {PORTFOLIO.profile.socials.twitter && (
              <a
                href={PORTFOLIO.profile.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter) profile"
                className="w-11 h-11 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-[8px] border border-(--border) text-(--ink-2) hover:text-(--accent) hover:border-(--accent) transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            )}
            <a
              href={`mailto:${PORTFOLIO.profile.socials.email}`}
              aria-label="Send email"
              className="w-11 h-11 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-[8px] border border-(--border) text-(--ink-2) hover:text-(--accent) hover:border-(--accent) transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-11 h-11 sm:w-9 sm:h-9 inline-flex items-center justify-center rounded-[8px] border border-(--border) text-(--ink-2) hover:text-(--accent) hover:border-(--accent) transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-(--border) text-[12px] text-(--ink-3)">
          © 2026 Tushar Jain
        </div>
      </div>
    </footer>
  );
}

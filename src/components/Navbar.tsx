'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

const NAV_LINKS = [
  { label: 'Home', href: '/', external: false },
  { label: 'Work', href: '/work', external: false },
  { label: 'Research', href: '/research', external: false },
  { label: 'About', href: '/about', external: false },
  { label: 'Resume', href: '/Tushar_Jain_Resume.pdf', external: true },
];

const SMOOTH_NAV_TRANSITION = {
  duration: 0.65,
  ease: [0.25, 0.1, 0.25, 1] as const,
};

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 56) return true;
        if (prev && y < 16) return false;
        return prev;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          paddingTop: scrolled ? 12 : 0,
          paddingLeft: scrolled ? 16 : 0,
          paddingRight: scrolled ? 16 : 0,
        }}
        transition={SMOOTH_NAV_TRANSITION}
        className="fixed top-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
      >
        <motion.div
          initial={false}
          animate={{
            maxWidth: scrolled ? 820 : 1920,
            height: scrolled ? 50 : 64,
            borderRadius: scrolled ? 28 : 0,
            paddingLeft: scrolled ? 20 : 28,
            paddingRight: scrolled ? 20 : 28,
          }}
          transition={SMOOTH_NAV_TRANSITION}
          className={`pointer-events-auto w-full flex items-center justify-between backdrop-blur-xl backdrop-saturate-150 bg-(--glass-bg) border border-(--glass-border) ${
            scrolled
              ? 'shadow-[inset_0_1px_0_var(--glass-highlight),0_10px_28px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_var(--glass-highlight),0_10px_28px_rgba(0,0,0,0.45)]'
              : 'border-t-transparent border-x-transparent shadow-[inset_0_-1px_0_var(--glass-highlight)]'
          }`}
        >
          <motion.div
            initial={false}
            animate={{
              maxWidth: scrolled ? 780 : 1120,
            }}
            transition={SMOOTH_NAV_TRANSITION}
            className="w-full mx-auto flex items-center justify-between gap-4"
          >
            {/* Left Logo + Wordmark */}
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-(--ink) hover:text-(--accent) transition-colors duration-300 shrink-0"
            >
              <svg
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className={`rounded-[7px] shrink-0 transition-all duration-500 ease-out ${
                  scrolled ? 'w-6 h-6' : 'w-7 h-7'
                }`}
              >
                <rect width="64" height="64" rx="16" fill="var(--accent)" />
                <path
                  d="M14 20H36M25 20V44"
                  stroke="#FAFAF7"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M44 20V37C44 41.9706 39.9706 46 35 46C31.9 46 29.2 44.4 27.6 42"
                  stroke="#FAFAF7"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="48.5" cy="15.5" r="3.5" fill="var(--bg)" />
              </svg>
              <span
                className={`font-display italic tracking-tight transition-all duration-500 ease-out ${
                  scrolled ? 'text-[18px]' : 'text-[21px] sm:text-[22px]'
                }`}
              >
                Tushar Jain
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary" className="hidden md:flex items-center gap-1 lg:gap-1.5">
              {NAV_LINKS.map((item) => {
                const isActive =
                  !item.external &&
                  (item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`));

                const linkClass = `rounded-full font-medium transition-all duration-500 ease-out whitespace-nowrap ${
                  scrolled ? 'px-2.5 lg:px-3 py-1 text-[12px]' : 'px-2.5 lg:px-3.5 py-1.5 text-[13px] lg:text-[14px]'
                } ${
                  isActive
                    ? 'bg-(--accent) text-white dark:text-[#0E0F0E]'
                    : 'text-(--ink-2) hover:text-(--ink) hover:bg-(--surface-2)'
                }`;

                if (item.external) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {item.label}
                    </a>
                  );
                }

                return (
                  <Link key={item.label} href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={handleThemeClick}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className={`inline-flex items-center justify-center rounded-full border border-(--glass-border) bg-(--surface) text-(--ink-2) hover:text-(--accent) hover:border-(--accent) transition-all duration-500 ease-out ml-1 overflow-hidden ${
                  scrolled ? 'w-8 h-8' : 'w-9 h-9'
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.svg
                      key="sun"
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 8, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                      className="w-4 h-4 text-amber-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </motion.svg>
                  ) : (
                    <motion.svg
                      key="moon"
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 8, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                      className="w-4 h-4 text-(--accent)"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </button>

              <Link
                href="/contact"
                className={`inline-flex items-center justify-center rounded-full bg-(--accent) hover:bg-(--accent-hover) text-white dark:text-[#0E0F0E] font-medium transition-all duration-500 ease-out ml-1 ${
                  scrolled ? 'h-8 px-3.5 text-[12px]' : 'h-9 px-4 text-[13px]'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Mobile Controls */}
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                type="button"
                onClick={handleThemeClick}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-(--glass-border) bg-(--surface) text-(--ink-2) overflow-hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {theme === 'dark' ? (
                    <motion.svg
                      key="sun-m"
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 8, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="w-4 h-4 text-amber-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </motion.svg>
                  ) : (
                    <motion.svg
                      key="moon-m"
                      initial={{ y: -8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 8, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="w-4 h-4 text-(--accent)"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.75}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen((v) => !v)}
                aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isOpen}
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-(--glass-border) bg-(--surface) text-(--ink)"
              >
                {isOpen ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      </motion.header>

      {/* Mobile Glass Sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-x-3 top-20 z-30 bg-(--glass-bg) backdrop-blur-xl border border-(--glass-border) rounded-[16px] md:hidden flex flex-col justify-between p-5 shadow-2xl max-h-[82vh] overflow-y-auto gap-4"
          >
            <nav aria-label="Mobile primary" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => {
                const isActive =
                  !item.external &&
                  (item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`));

                if (item.external) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="min-h-[48px] flex items-center justify-between px-4 rounded-[10px] text-[17px] font-medium text-(--ink) hover:bg-(--surface-2)"
                    >
                      <span>{item.label}</span>
                      <span className="text-(--ink-3) text-sm">↗</span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`min-h-[48px] flex items-center justify-between px-4 rounded-[10px] text-[17px] font-medium ${
                      isActive
                        ? 'bg-(--accent-soft) text-(--accent)'
                        : 'text-(--ink) hover:bg-(--surface-2)'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-(--ink-3) text-sm">→</span>
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="min-h-[48px] w-full inline-flex items-center justify-center rounded-full bg-(--accent) text-white dark:text-[#0E0F0E] text-[16px] font-medium"
            >
              Contact
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

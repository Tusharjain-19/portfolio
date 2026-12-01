'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ShopShutterLoader() {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>('closed');

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setPhase('done');
      return;
    }

    // Brief beat showing the closed shop shutter & OPEN sign, then roll shutter upward
    const openTimer = setTimeout(() => {
      setPhase('opening');
    }, 550);

    const doneTimer = setTimeout(() => {
      setPhase('done');
    }, 1500);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[99990] overflow-hidden ${
          phase === 'opening' ? 'pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        {/* Top Shutter Drum Box (Housing) */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: phase === 'opening' ? '-100%' : 0 }}
          transition={{ duration: 0.45, delay: phase === 'opening' ? 0.52 : 0, ease: [0.4, 0, 0.2, 1] }}
          className="absolute top-0 inset-x-0 h-5 bg-[#2A2D2B] border-b border-black/30 z-20 shadow-md"
        />

        {/* Rolling Indian Shop Shutter Curtain */}
        <motion.div
          initial={{ y: '0%' }}
          animate={{ y: phase === 'opening' ? '-105%' : '0%' }}
          transition={{
            duration: 0.9,
            ease: [0.65, 0, 0.35, 1],
          }}
          className="relative w-full h-full flex flex-col justify-between select-none"
          style={{
            // Corrugated steel/painted Indian shop shutter slats
            backgroundImage:
              'repeating-linear-gradient(180deg, #E8E5DC 0px, #E8E5DC 22px, #D7D3C7 23px, #C7C2B4 26px, #F2EFE7 27px, #E8E5DC 30px)',
            boxShadow: 'inset 10px 0 18px rgba(0,0,0,0.12), inset -10px 0 18px rgba(0,0,0,0.12)',
          }}
        >
          {/* Left & Right Vertical Shutter Channel Rails */}
          <div className="absolute inset-y-0 left-0 w-3 sm:w-4 bg-[#2E312F] border-r border-black/25 shadow-inner z-10" />
          <div className="absolute inset-y-0 right-0 w-3 sm:w-4 bg-[#2E312F] border-l border-black/25 shadow-inner z-10" />

          {/* Top Slats Spacer */}
          <div className="h-12" />

          {/* Center Stencil Branding + Hanging Shop Sign */}
          <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center">
            {/* Painted Shop Header Stencil */}
            <div className="px-6 py-4 rounded-[8px] border-2 border-[#0F6E62]/30 bg-[#FAFAF7]/90 backdrop-blur-xs shadow-sm">
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#0F6E62] font-semibold">
                Tushar Jain · Bengaluru
              </p>
              <p className="font-display italic text-[32px] sm:text-[42px] leading-tight text-[#121212] mt-0.5">
                Tushar&apos;s Studio
              </p>
            </div>

            {/* Hanging "OPEN" Sign Board */}
            <motion.div
              initial={{ rotate: -4 }}
              animate={{
                rotate: phase === 'opening' ? [-3, 4, -2] : [2, -2, 1, 0],
              }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top center' }}
              className="flex flex-col items-center -mt-0.5"
            >
              {/* Hanging String */}
              <div className="w-[2px] h-5 bg-[#4A4A46]" />
              <div className="px-4 py-1.5 rounded-[6px] bg-[#0F6E62] border border-[#0B574E] shadow-md flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
                <span className="font-mono text-[11px] font-bold tracking-[0.2em] text-[#FAFAF7] uppercase">
                  {phase === 'opening' ? 'Open' : 'Opening'}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Heavy Bottom Lock Bar & Lift Handles */}
          <div className="relative z-10 w-full bg-[#2E312F] border-t-4 border-[#1B1D1C] h-10 sm:h-12 px-8 flex items-center justify-between shadow-[0_-6px_20px_rgba(0,0,0,0.22)]">
            {/* Left Latch */}
            <div className="w-8 h-2.5 rounded-full bg-[#5C615D] border border-black/40" />

            {/* Center Metal Lift Handle */}
            <div className="flex flex-col items-center">
              <div className="w-24 sm:w-32 h-3 rounded-full bg-[#7A807B] border border-black/50 shadow-inner" />
            </div>

            {/* Right Latch */}
            <div className="w-8 h-2.5 rounded-full bg-[#5C615D] border border-black/40" />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

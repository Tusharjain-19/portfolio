'use client';

import React, { useEffect, useState, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useVelocity,
  useAnimationFrame,
  AnimatePresence,
} from 'framer-motion';

type CursorVariant = 'default' | 'link' | 'view' | 'text';

interface InkDrop {
  id: number;
  x: number;
  y: number;
}

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState('');
  const [isPressed, setIsPressed] = useState(false);
  const [inkDrops, setInkDrops] = useState<InkDrop[]>([]);
  const dropId = useRef(0);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Brush halo lags smoothly behind the nib like ink on paper
  const haloX = useSpring(mouseX, { damping: 26, stiffness: 320, mass: 0.5 });
  const haloY = useSpring(mouseY, { damping: 26, stiffness: 320, mass: 0.5 });

  // Precision calligraphic nib tracks tightly
  const nibX = useSpring(mouseX, { damping: 42, stiffness: 950, mass: 0.2 });
  const nibY = useSpring(mouseY, { damping: 42, stiffness: 950, mass: 0.2 });

  const velX = useVelocity(haloX);
  const velY = useVelocity(haloY);

  const stretchX = useMotionValue(1);
  const stretchY = useMotionValue(1);
  const angle = useMotionValue(0);

  useAnimationFrame(() => {
    if (!enabled || variant === 'view') {
      stretchX.set(1);
      stretchY.set(1);
      return;
    }
    const vx = velX.get();
    const vy = velY.get();
    const speed = Math.min(Math.hypot(vx, vy), 1800);
    const squeeze = (speed / 1800) * 0.28;
    stretchX.set(1 + squeeze);
    stretchY.set(1 - squeeze * 0.65);
    if (speed > 20) {
      angle.set((Math.atan2(vy, vx) * 180) / Math.PI);
    }
  });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);
    return () => {
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const handleDown = (e: MouseEvent) => {
      setIsPressed(true);
      const id = ++dropId.current;
      setInkDrops((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setInkDrops((prev) => prev.filter((d) => d.id !== id));
      }, 450);
    };

    const handleUp = () => setIsPressed(false);

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const viewEl = target.closest('[data-cursor-text]');
      const interactiveEl = target.closest('a, button, [role="button"], select, summary');
      const textInputEl = target.closest('input, textarea, [contenteditable="true"]');

      if (viewEl) {
        setLabel(viewEl.getAttribute('data-cursor-text') || 'View');
        setVariant('view');
      } else if (interactiveEl) {
        setLabel('');
        setVariant('link');
      } else if (textInputEl) {
        setLabel('');
        setVariant('text');
      } else {
        setLabel('');
        setVariant('default');
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('mouseover', handleOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <>
      <style jsx global>{`
        @media (hover: hover) and (pointer: fine) {
          html, body, a, button, [role="button"], select {
            cursor: none !important;
          }
          input, textarea, [contenteditable="true"] {
            cursor: text !important;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="custom-cursor-layer pointer-events-none fixed inset-0 z-99999 overflow-hidden"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 150ms ease' }}
      >
        {/* Calligraphic brush halo (stretches gently with motion) */}
        <motion.div
          className="fixed top-0 left-0 flex items-center justify-center rounded-full pointer-events-none"
          style={{
            x: haloX,
            y: haloY,
            translateX: '-50%',
            translateY: '-50%',
            rotate: angle,
            scaleX: stretchX,
            scaleY: stretchY,
          }}
          animate={{
            width: variant === 'view' ? 76 : variant === 'link' ? 44 : variant === 'text' ? 24 : 34,
            height: variant === 'view' ? 76 : variant === 'link' ? 44 : variant === 'text' ? 24 : 34,
            backgroundColor:
              variant === 'view'
                ? 'var(--ink)'
                : variant === 'link'
                ? 'var(--accent-soft)'
                : 'transparent',
            borderWidth: variant === 'view' ? 0 : 1.5,
            borderStyle: 'solid',
            borderColor:
              variant === 'link'
                ? 'var(--accent)'
                : variant === 'text'
                ? 'var(--ink-3)'
                : 'color-mix(in srgb, var(--ink) 38%, transparent)',
            scale: isPressed ? 0.84 : 1,
          }}
          transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <AnimatePresence mode="wait">
            {variant === 'view' && label && (
              <motion.span
                key={label}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.15 }}
                className="font-display italic text-[15px] tracking-tight text-(--bg) select-none flex items-center gap-1"
              >
                <span>{label}</span>
                <span className="font-body not-italic text-[11px]">↗</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Precision ink nib (rotates 45deg like a fountain pen tip) */}
        <motion.div
          className="fixed top-0 left-0 pointer-events-none"
          style={{
            x: nibX,
            y: nibY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            opacity: variant === 'view' || variant === 'text' ? 0 : 1,
            width: variant === 'link' ? 5 : 6,
            height: variant === 'link' ? 5 : 6,
            rotate: variant === 'link' ? 45 : 0,
            borderRadius: variant === 'link' ? '1px' : '999px',
            backgroundColor: variant === 'link' ? 'var(--accent)' : 'var(--ink)',
            scale: isPressed ? 1.5 : 1,
          }}
          transition={{ duration: 0.14, ease: [0.2, 0.8, 0.2, 1] }}
        />

        {/* Ink-drop press ripple */}
        <AnimatePresence>
          {inkDrops.map((drop) => (
            <motion.div
              key={drop.id}
              initial={{ opacity: 0.55, scale: 0.25 }}
              animate={{ opacity: 0, scale: 2.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.2, 0.8, 0.2, 1] }}
              className="fixed top-0 left-0 w-9 h-9 rounded-full border border-(--accent) pointer-events-none"
              style={{
                x: drop.x,
                y: drop.y,
                translateX: '-50%',
                translateY: '-50%',
              }}
            />
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}

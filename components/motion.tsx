'use client';

import { useEffect } from 'react';
import { animate, inView, scroll } from 'framer-motion';

export function InvitationMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stopReveal = inView('[data-reveal]', element => {
      const controller = animate(element, { opacity: [0.6, 1], y: [15, 0] }, { duration: 0.7, ease: [0.22, 1, 0.36, 1] });
      return () => controller.complete();
    }, { amount: 0.2 });
    const timeline = document.querySelector<HTMLElement>('.timeline-list');
    const line = document.querySelector<HTMLElement>('.timeline-progress');
    const stopScroll = timeline && line ? scroll((progress: number) => {
      line.style.transform = 'scaleY(' + progress + ')';
    }, { target: timeline, offset: ['start 80%', 'end 55%'] }) : undefined;
    const hero = document.querySelector<HTMLElement>('.hero');
    const stopBotanicals = hero ? scroll((progress: number) => {
      hero.style.setProperty('--botanical-shift', Math.round(progress * 24) + 'px');
    }, { target: hero, offset: ['start start', 'end start'] }) : undefined;
    return () => { stopReveal(); stopScroll?.(); stopBotanicals?.(); };
  }, []);
  return null;
}


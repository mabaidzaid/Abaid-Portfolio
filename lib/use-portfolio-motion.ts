"use client";

import { useEffect, type RefObject } from 'react';

const revealSelector = [
  '.section-header', '.project-filters', '.project-card', '.about-portrait', '.about-layout',
  '.stats', '.tech-item', '.additional-tech', '.tool-grid', '.skills-groups > div',
  '.service-item', '.resume-heading', '.timeline-item', '.certificates',
  '.quote-box', '.quote-controls', '.contact-details', '.contact-form',
  '.direct-email', '.site-footer',
].join(',');

export function usePortfolioMotion(root: RefObject<HTMLDivElement | null>, filter: string) {
  useEffect(() => {
    const container = root.current;
    if (!container || !('IntersectionObserver' in window)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const elements = Array.from(container.querySelectorAll<HTMLElement>(revealSelector));
    const sections = Array.from(container.querySelectorAll<HTMLElement>('.section'));
    const show = (element: HTMLElement) => {
      element.dataset.reveal = 'visible';
      revealObserver.unobserve(element);
    };
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) show(entry.target as HTMLElement);
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' });
    const ambientObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.target.classList.toggle('ambient-active', entry.isIntersecting));
    }, { threshold: 0 });

    const setup = () => {
      revealObserver.disconnect();
      ambientObserver.disconnect();
      elements.forEach(element => {
        if (preference.matches || element.dataset.reveal === 'visible' || element.getBoundingClientRect().bottom <= 0) {
          element.dataset.reveal = 'visible';
          return;
        }
        const siblings = element.parentElement ? Array.from(element.parentElement.children) : [];
        const stagger = element.matches('.project-card, .tech-item, .service-item, .skills-groups > div');
        element.style.setProperty('--reveal-delay', `${stagger ? (siblings.indexOf(element) % 3) * 90 : 0}ms`);
        element.dataset.reveal = 'pending';
        revealObserver.observe(element);
      });
      sections.forEach(section => {
        section.classList.remove('ambient-active');
        if (!preference.matches) ambientObserver.observe(section);
      });
    };
    // Keyboard navigation must never land inside visually hidden content.
    const revealFocused = (event: FocusEvent) => {
      if (event.target instanceof Element) {
        const element = event.target.closest<HTMLElement>('[data-reveal="pending"]');
        if (element) show(element);
      }
    };
    setup();
    preference.addEventListener('change', setup);
    container.addEventListener('focusin', revealFocused);
    return () => {
      revealObserver.disconnect();
      ambientObserver.disconnect();
      preference.removeEventListener('change', setup);
      container.removeEventListener('focusin', revealFocused);
      elements.forEach(element => {
        if (element.dataset.reveal === 'pending') delete element.dataset.reveal;
      });
      sections.forEach(section => section.classList.remove('ambient-active'));
    };
  }, [root, filter]);
}

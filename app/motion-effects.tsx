'use client';

import { useEffect } from 'react';

export default function MotionEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const targets = document.querySelectorAll(
      '.hero-copy, .hero-art, .intro-grid > *, .about-grid > *, .project-row, .timeline-item, .skill-cloud span, .contact-section .section-wrap > *'
    );

    targets.forEach((element, index) => {
      element.setAttribute('data-reveal', '');
      if (element.classList.contains('project-row') || element.classList.contains('timeline-item')) {
        (element as HTMLElement).style.setProperty('--reveal-delay', `${Math.min(index % 7, 6) * 65}ms`);
      }
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-visible', 'true');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

    targets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}

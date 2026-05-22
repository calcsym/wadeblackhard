'use client';

import { ReactNode, useEffect, useRef } from 'react';

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const NarrativeMotion = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const sections = Array.from(
      scroller.querySelectorAll<HTMLElement>('.narrative-section')
    );

    const scrollToSection = (hash: string, behavior: ScrollBehavior) => {
      const target = scroller.querySelector<HTMLElement>(hash);
      if (!target) return;

      target.setAttribute('data-visible', 'true');
      window.scrollTo({ top: 0, behavior: 'auto' });
      scroller.scrollTo({
        top: target.offsetTop,
        behavior,
      });
    };

    const handleHashClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      const hash = link?.getAttribute('href');
      if (!hash || hash === '#') return;

      const target = scroller.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      window.history.pushState(null, '', hash);
      scrollToSection(hash, 'smooth');
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
          }
        });
      },
      {
        root: scroller,
        threshold: 0.35,
      }
    );

    sections.forEach((section) => observer.observe(section));

    let animationFrame = 0;
    const updateParallax = () => {
      const scrollerBounds = scroller.getBoundingClientRect();
      const parallaxItems = scroller.querySelectorAll<HTMLElement>(
        '[data-parallax]'
      );
      const viewportMidpoint = scroller.scrollTop + scroller.clientHeight / 2;

      sections.forEach((section) => {
        const distanceFromViewport = Math.abs(
          section.offsetTop - scroller.scrollTop
        );

        if (distanceFromViewport < scroller.clientHeight * 0.8) {
          section.setAttribute('data-visible', 'true');
        }
      });

      scroller
        .querySelectorAll<HTMLVideoElement>('video[data-play-when-visible]')
        .forEach((video) => {
          const section = video.closest<HTMLElement>('.narrative-section');
          if (!section) return;

          const sectionStart = section.offsetTop;
          const sectionEnd = sectionStart + section.offsetHeight;
          const isActive =
            viewportMidpoint >= sectionStart && viewportMidpoint <= sectionEnd;

          if (isActive) {
            if (!video.dataset.started) {
              video.currentTime = 0;
              video.dataset.started = 'true';
            }
            video.play().catch(() => undefined);
          } else {
            video.pause();
          }
        });

      parallaxItems.forEach((item) => {
        const bounds = item.getBoundingClientRect();
        const progress =
          (bounds.top - scrollerBounds.top) /
          Math.max(scrollerBounds.height, 1);
        const depth = Number(item.dataset.parallax || 18);
        const offset = clamp(progress * depth, -depth, depth);
        item.style.transform = `translate3d(0, ${offset}px, 0) scale(1.06)`;
      });
    };

    const requestParallaxUpdate = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    if (window.location.hash) {
      requestAnimationFrame(() => {
        scrollToSection(window.location.hash, 'auto');
        requestParallaxUpdate();
      });
    }

    scroller.addEventListener('click', handleHashClick);
    scroller.addEventListener('scroll', requestParallaxUpdate, {
      passive: true,
    });
    window.addEventListener('resize', requestParallaxUpdate);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
      scroller.removeEventListener('click', handleHashClick);
      scroller.removeEventListener('scroll', requestParallaxUpdate);
      window.removeEventListener('resize', requestParallaxUpdate);
    };
  }, []);

  return (
    <div ref={scrollerRef} className={className}>
      {children}
    </div>
  );
};

export default NarrativeMotion;

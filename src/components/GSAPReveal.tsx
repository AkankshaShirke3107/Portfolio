'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface GSAPRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: boolean;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export default function GSAPReveal({
  children,
  className = '',
  stagger = false,
  delay = 0,
  direction = 'up',
}: GSAPRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const getTransform = () => {
      switch (direction) {
        case 'up': return { y: 40 };
        case 'down': return { y: -40 };
        case 'left': return { x: 40 };
        case 'right': return { x: -40 };
        default: return {};
      }
    };

    const elementsToAnimate = stagger
      ? gsap.utils.toArray('.reveal-item', container)
      : container;

    if (stagger && (elementsToAnimate as HTMLElement[]).length === 0) return;

    gsap.fromTo(
      elementsToAnimate,
      {
        opacity: 0,
        ...getTransform(),
      },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: stagger ? 0.1 : 0,
        delay: delay,
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(t => {
        if (t.vars.trigger === container) t.kill();
      });
    };
  }, [stagger, delay, direction]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

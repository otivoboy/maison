"use client";

import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const bg1Ref = useRef<HTMLDivElement>(null);
  const bg2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animate = () => {
      const scrollY = window.scrollY;

      if (bg1Ref.current) {
        bg1Ref.current.style.transform = `translate(${scrollY * 0.25}px, ${scrollY * 0.35}px)`;
      }
      if (bg2Ref.current) {
        bg2Ref.current.style.transform = `translate(${-scrollY * 0.18}px, ${-scrollY * 0.25}px)`;
      }
      requestAnimationFrame(animate);
    };

    const animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden">
      <div ref={bg1Ref} className="bg-layer-1"></div>
      <div ref={bg2Ref} className="bg-layer-2"></div>
    </div>
  );
}

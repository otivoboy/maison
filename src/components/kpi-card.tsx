"use client";

import { useEffect, useState } from 'react';

interface KPICardProps {
  label: string;
  value: string | number;
  unit?: string;
  animate?: boolean;
}

export default function KPICard({ label, value, unit, animate = true }: KPICardProps) {
  const [displayValue, setDisplayValue] = useState(animate ? 0 : value);

  useEffect(() => {
    if (!animate || typeof value !== 'number') {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const end = value;
    if (end === 0) return;
    
    const duration = 2000;
    const frameRate = 60;
    const totalFrames = (duration / 1000) * frameRate;
    const increment = end / totalFrames;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.ceil(start));
      }
    }, 1000 / frameRate);

    return () => clearInterval(timer);
  }, [value, animate]);
  
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return num.toLocaleString('en-US');
    }
    return Math.ceil(num);
  }

  return (
    <div className="text-center py-8 px-4">
      <p className="text-xs font-sans tracking-widest uppercase text-accent mb-3">{label}</p>
      <div className="text-4xl md:text-5xl mb-2">
        {typeof displayValue === 'number' ? formatNumber(displayValue) : displayValue}
        {unit && <span className="text-2xl">{unit}</span>}
      </div>
    </div>
  );
}

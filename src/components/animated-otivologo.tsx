"use client";

import { useEffect, useRef } from 'react';
import { cn } from "@/lib/utils";

interface AnimatedOtivoLogoProps extends React.SVGProps<SVGSVGElement> {}

export default function AnimatedOtivoLogo({ className, ...props }: AnimatedOtivoLogoProps) {
  const textRef = useRef<SVGTextElement>(null);

  useEffect(() => {
    const textElement = textRef.current;
    if (textElement && 'getTotalLength' in textElement && typeof (textElement as any).getTotalLength === 'function') {
      const length = (textElement as any).getTotalLength();
      textElement.style.strokeDasharray = `${length}`;
      textElement.style.strokeDashoffset = `${length}`;
    }
  }, []);

  return (
    <svg
      viewBox="0 0 400 60"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      {...props}
    >
      <text
        ref={textRef}
        id="otivo-text-animated"
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="60"
        fontFamily="'Cormorant Garamond', serif"
        fontWeight="400"
      >
        OTIVO
      </text>
    </svg>
  );
}

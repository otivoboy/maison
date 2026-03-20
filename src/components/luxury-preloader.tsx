"use client";

import { useEffect, useState } from 'react';

export default function LuxuryPreloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFading(true);
    }, 2200);

    const loadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(loadTimer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`fixed inset-0 bg-background z-[9999] flex items-center justify-center transition-opacity duration-300 ${
        isFading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,hsl(var(--accent)/0.05)_25%,hsl(var(--accent)/0.05)_50%,transparent_50%,transparent_75%,hsl(var(--accent)/0.05)_75%,hsl(var(--accent)/0.05))] bg-[length:40px_40px] animate-pulse" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center space-y-8">
        <div className="relative w-32 h-32">
          <div
            className="absolute inset-0 rounded-full border-2 border-accent/30 animate-spin"
            style={{ animationDuration: '8s' }}
          />
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-amber-900 to-amber-950 shadow-2xl border-4 border-amber-800 flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Hour markers */}
              <div className="absolute inset-0 flex items-center justify-center">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-px h-2.5 bg-white"
                    style={{
                      transform: `rotate(${i * 30}deg) translateY(-28px)`,
                    }}
                  />
                ))}
              </div>

              {/* Hour hand */}
              <div
                className="absolute w-1.5 h-6 bg-white rounded-full origin-bottom animate-rotate-hour"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: 'translateX(-50%) translateY(-100%)',
                }}
              />

              {/* Minute hand */}
              <div
                className="absolute w-1 h-9 bg-accent rounded-full origin-bottom animate-rotate-minute"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: 'translateX(-50%) translateY(-100%)',
                }}
              />

              {/* Second hand */}
              <div
                className="absolute w-px h-11 bg-red-500 origin-bottom animate-rotate-second"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: 'translateX(-50%) translateY(-100%)',
                }}
              />
              
              <div className="absolute w-2.5 h-2.5 bg-accent rounded-full z-20" />

              <div className="absolute bottom-3 text-center">
                <div className="text-xs font-logo text-white tracking-widest">OTIVO</div>
              </div>
            </div>
          </div>
          <div className="absolute inset-2 rounded-full bg-accent/10 blur-lg animate-pulse" />
        </div>
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-logo font-light text-foreground">OTIVO</h2>
          <p className="text-sm text-muted-foreground font-sans tracking-widest uppercase">Loading Excellence</p>
          <div className="flex gap-1 justify-center">
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  imageHint: string;
  cta: string;
  ctaLink: string;
}

interface HeroSectionProps {
  slides: HeroSlide[];
}

export default function HeroSection({ slides }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [preview, setPreview] = useState<null | 'left' | 'right'>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const getIndex = useCallback((offset: number) => {
    return (currentSlide + offset + slides.length) % slides.length;
  }, [currentSlide, slides.length]);

  const nextSlide = useCallback(() => {
    setCurrentSlide(getIndex(1));
  }, [getIndex]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(getIndex(-1));
  }, [getIndex]);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const autoRotateInterval = setInterval(() => {
      setPreview(null);
      nextSlide();
    }, 5000);
    return () => clearInterval(autoRotateInterval);
  }, [isAutoPlaying, nextSlide]);
  
  const handleNextClick = () => {
    setIsAutoPlaying(false);
    setPreview(null);
    nextSlide();
  };

  const handlePrevClick = () => {
    setIsAutoPlaying(false);
    setPreview(null);
    prevSlide();
  };

  const handleMouseEnter = (direction: 'left' | 'right') => {
    setIsAutoPlaying(false);
    setPreview(direction);
  };
  
  const handleMouseLeave = () => {
    setPreview(null);
    if (!isAutoPlaying) {
      setTimeout(() => setIsAutoPlaying(true), 100);
    }
  };

  const getSlideClass = (index: number) => {
    const activeIndex = currentSlide;
    const prevIndex = getIndex(-1);
    const nextIndex = getIndex(1);
    
    let classes = '';
    if (index === activeIndex) classes += ' active';
    if (index === prevIndex) classes += ' prev';
    if (index === nextIndex) classes += ' next';
    return classes;
  };
  
  return (
    <div id="carousel" className={`relative w-full h-screen overflow-hidden ${preview === 'right' ? 'preview-right' : ''} ${preview === 'left' ? 'preview-left' : ''}`}>
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`slide absolute top-0 h-full bg-cover bg-center 
            ${getSlideClass(index)}
            ${index === currentSlide ? 'opacity-100 z-10 w-full left-0' : 'opacity-0 left-0 w-full'}`
          }
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
            data-ai-hint={slide.imageHint}
          />
          <div className="absolute inset-0 bg-black/40" />

          <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-4 pb-[5vh]">
            <div className="content-overlay bg-black/40 p-4 max-w-[80%] rounded-md">
              <h2 className="text-xl md:text-2xl mb-2.5 font-headline text-white">
                {slide.subtitle}
              </h2>
              <Link href={slide.ctaLink} className="read-more-btn">
                {slide.cta}
              </Link>
            </div>
          </div>
        </div>
      ))}

      <button
        id="prev-slide"
        onClick={handlePrevClick}
        onMouseEnter={() => handleMouseEnter('left')}
        onMouseLeave={handleMouseLeave}
        aria-label="Previous slide"
        className="carousel-control absolute top-1/2 -translate-y-1/2 left-0 z-20 p-5 text-4xl bg-transparent border-none text-white cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
      >
        <ChevronLeft size={40} />
      </button>
      <button
        id="next-slide"
        onClick={handleNextClick}
        onMouseEnter={() => handleMouseEnter('right')}
        onMouseLeave={handleMouseLeave}
        aria-label="Next slide"
        className="carousel-control absolute top-1/2 -translate-y-1/2 right-0 z-20 p-5 text-4xl bg-transparent border-none text-white cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
      >
        <ChevronRight size={40} />
      </button>
    </div>
  );
}

"use client";

import { useEffect, useRef } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { cn } from '@/lib/utils';

interface Person {
  id: number;
  name: string;
  title: string;
  maison: string;
  image: string;
  imageHint: string;
}

export default function PeoplePage() {
  const { t } = useTranslation();

const people: Person[] = [
    // Ladies (IDs 1-20)
    { id: 1, name: 'DORI', title: 'Commercial Director, Givenchy', maison: 'Givenchy', image: PlaceHolderImages.find(p => p.id === 'people-1')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-1')!.imageHint },
    { id: 2, name: 'FEDERICA', title: 'Department Manager, Givenchy', maison: 'Givenchy', image: PlaceHolderImages.find(p => p.id === 'people-2')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-2')!.imageHint },
    { id: 3, name: 'CHRISTINA', title: 'VP Human Resources, Fendi', maison: 'Fendi', image: PlaceHolderImages.find(p => p.id === 'people-3')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-3')!.imageHint },
    { id: 4, name: 'VIRGINIE', title: 'Global Digital Marketing, Bulgari', maison: 'Bulgari', image: PlaceHolderImages.find(p => p.id === 'people-4')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-4')!.imageHint },
    { id: 5, name: 'SOFIA', title: 'Store Director, Celine', maison: 'Celine', image: PlaceHolderImages.find(p => p.id === 'people-5')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-5')!.imageHint },
    { id: 6, name: 'ELENA', title: 'Backoffice IT Director, Moët Hennessy', maison: 'Moët Hennessy', image: PlaceHolderImages.find(p => p.id === 'people-6')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-6')!.imageHint },
    { id: 7, name: 'MARIA', title: 'Deputy Editorial Director, Le Parisien', maison: 'Le Parisien', image: PlaceHolderImages.find(p => p.id === 'people-7')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-7')!.imageHint },
    { id: 8, name: 'SOPHIE', title: 'CIO, Louis Vuitton China', maison: 'Louis Vuitton', image: PlaceHolderImages.find(p => p.id === 'people-8')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-8')!.imageHint },
    { id: 9, name: 'EMMA', title: 'Boutique Manager, Fred', maison: 'Fred', image: PlaceHolderImages.find(p => p.id === 'people-9')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-9')!.imageHint },
    { id: 10, name: 'ANNA', title: 'Head of Finance & Operations, Moët Hennessy', maison: 'Moët Hennessy', image: PlaceHolderImages.find(p => p.id === 'people-10')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-10')!.imageHint },
    { id: 11, name: 'CHLOE', title: 'Store Manager, Sephora', maison: 'Sephora', image: PlaceHolderImages.find(p => p.id === 'people-11')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-11')!.imageHint },
    { id: 12, name: 'ISABELLA', title: 'Store Manager, Louis Vuitton HK', maison: 'Louis Vuitton', image: PlaceHolderImages.find(p => p.id === 'people-12')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-12')!.imageHint },
    { id: 13, name: 'EVA', title: 'Product Manager, Dior', maison: 'Dior', image: PlaceHolderImages.find(p => p.id === 'people-13')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-13')!.imageHint },
    { id: 14, name: 'ALICE', title: 'Lead Designer, Fendi', maison: 'Fendi', image: PlaceHolderImages.find(p => p.id === 'people-14')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-14')!.imageHint },
    { id: 15, name: 'ZARA', title: 'Marketing Lead, Celine', maison: 'Celine', image: PlaceHolderImages.find(p => p.id === 'people-15')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-15')!.imageHint },
    { id: 16, name: 'JULIA', title: 'Data Analyst, OTIVO', maison: 'OTIVO', image: PlaceHolderImages.find(p => p.id === 'people-16')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-16')!.imageHint },
    { id: 17, name: 'MIA', title: 'Creative Director, Dior', maison: 'Dior', image: PlaceHolderImages.find(p => p.id === 'people-17')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-17')!.imageHint },
    { id: 18, name: 'VICTORIA', title: 'Brand Manager, Chanel', maison: 'Chanel', image: PlaceHolderImages.find(p => p.id === 'people-18')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-18')!.imageHint },
    { id: 19, name: 'LAURA', title: 'Marketing Director, Hermès', maison: 'Hermès', image: PlaceHolderImages.find(p => p.id === 'people-19')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-19')!.imageHint },
    { id: 20, name: 'CLARA', title: 'Operations Manager, Cartier', maison: 'Cartier', image: PlaceHolderImages.find(p => p.id === 'people-20')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-20')!.imageHint },
    
    // Men (IDs 21-40)
    { id: 21, name: 'KEANU', title: 'Product Manager, Yves Saint Laurent', maison: 'YSL', image: PlaceHolderImages.find(p => p.id === 'people-21')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-21')!.imageHint },
    { id: 22, name: 'CHARLY', title: 'Communications Director, Balenciaga', maison: 'Balenciaga', image: PlaceHolderImages.find(p => p.id === 'people-22')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-22')!.imageHint },
    { id: 23, name: 'PIERRE', title: 'HR Manager, OTIVO', maison: 'OTIVO', image: PlaceHolderImages.find(p => p.id === 'people-23')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-23')!.imageHint },
    { id: 24, name: 'ANDREW', title: 'Logistics Coordinator, Tiffany & Co.', maison: 'Tiffany & Co.', image: PlaceHolderImages.find(p => p.id === 'people-24')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-24')!.imageHint },
    { id: 25, name: 'FABRIZIO', title: 'Visual Merchandiser, Bulgari', maison: 'Bulgari', image: PlaceHolderImages.find(p => p.id === 'people-25')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-25')!.imageHint },
    { id: 26, name: 'CHRIS', title: 'E-commerce Manager, Sephora', maison: 'Sephora', image: PlaceHolderImages.find(p => p.id === 'people-26')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-26')!.imageHint },
    { id: 27, name: 'MARCO', title: 'Jewelry Designer, Fred', maison: 'Fred', image: PlaceHolderImages.find(p => p.id === 'people-27')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-27')!.imageHint },
    { id: 28, name: 'DAVID', title: 'Watchmaker, TAG Heuer', maison: 'TAG Heuer', image: PlaceHolderImages.find(p => p.id === 'people-28')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-28')!.imageHint },
    { id: 29, name: 'ALEX', title: 'Legal Counsel, OTIVO', maison: 'OTIVO', image: PlaceHolderImages.find(p => p.id === 'people-29')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-29')!.imageHint },
    { id: 30, name: 'THOMAS', title: 'Winemaker, Moët & Chandon', maison: 'Moët & Chandon', image: PlaceHolderImages.find(p => p.id === 'people-30')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-30')!.imageHint },
    { id: 31, name: 'LUCAS', title: 'Retail Architect, Louis Vuitton', maison: 'Louis Vuitton', image: PlaceHolderImages.find(p => p.id === 'people-31')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-31')!.imageHint },
    { id: 32, name: 'LEO', title: 'Sustainability Officer, Stella McCartney', maison: 'Stella McCartney', image: PlaceHolderImages.find(p => p.id === 'people-32')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-32')!.imageHint },
    { id: 33, name: 'HUGO', title: 'Digital Analyst, Fendi', maison: 'Fendi', image: PlaceHolderImages.find(p => p.id === 'people-33')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-33')!.imageHint },
    { id: 34, name: 'GABRIEL', title: 'Packaging Designer, Dior', maison: 'Dior', image: PlaceHolderImages.find(p => p.id === 'people-34')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-34')!.imageHint },
    { id: 35, name: 'MAXIME', title: 'Event Manager, Veuve Clicquot', maison: 'Veuve Clicquot', image: PlaceHolderImages.find(p => p.id === 'people-35')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-35')!.imageHint },
    { id: 36, name: 'OSCAR', title: 'IT Support Specialist, OTIVO', maison: 'OTIVO', image: PlaceHolderImages.find(p => p.id === 'people-36')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-36')!.imageHint },
    { id: 37, name: 'NATHAN', title: 'Leather Artisan, Loewe', maison: 'Loewe', image: PlaceHolderImages.find(p => p.id === 'people-37')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-37')!.imageHint },
    { id: 38, name: 'ARTHUR', title: 'Client Advisor, Rimowa', maison: 'Rimowa', image: PlaceHolderImages.find(p => p.id === 'people-38')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-38')!.imageHint },
    { id: 39, name: 'LOUIS', title: 'Perfumer, Guerlain', maison: 'Guerlain', image: PlaceHolderImages.find(p => p.id === 'people-39')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-39')!.imageHint },
    { id: 40, name: 'SAMUEL', title: 'Supply Chain Manager, Hublot', maison: 'Hublot', image: PlaceHolderImages.find(p => p.id === 'people-40')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'people-40')!.imageHint },
  ];
  
  const bg1Ref = useRef<HTMLDivElement>(null);
  const bg2Ref = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const activeRowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scrollSpeed = 6;
    const edgeThreshold = 80;

    const startScrolling = (element: HTMLDivElement, direction: 'left' | 'right') => {
      if (activeRowRef.current === element && scrollIntervalRef.current) {
        return;
      }
      stopScrolling();
      activeRowRef.current = element;

      scrollIntervalRef.current = setInterval(() => {
        const isAtStart = element.scrollLeft <= 0;
        const isAtEnd = Math.ceil(element.scrollLeft + element.clientWidth) >= element.scrollWidth - 10;
        
        if (direction === 'left') {
          if (isAtStart) { stopScrolling(); return; }
        } else if (direction === 'right') {
          if (isAtEnd) { stopScrolling(); return; }
        }
        
        element.scrollLeft += (direction === 'left' ? -scrollSpeed : scrollSpeed);
      }, 10);
    };

    const stopScrolling = () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
        activeRowRef.current = null;
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      const row = event.currentTarget as HTMLDivElement;
      const rect = row.getBoundingClientRect();
      const mouseX = event.clientX;
      const relativeX = mouseX - rect.left;

      if (relativeX < edgeThreshold) {
        if (row.scrollLeft > 0) {
          startScrolling(row, 'left');
        } else {
          stopScrolling();
        }
      } else if (rect.width - relativeX < edgeThreshold) {
        const maxScrollLeft = row.scrollWidth - row.clientWidth;
        if (row.scrollLeft < maxScrollLeft) {
          startScrolling(row, 'right');
        } else {
          stopScrolling();
        }
      } else {
        if (activeRowRef.current === row) {
          stopScrolling();
        }
      }
    };

    const rows = rowRefs.current.filter(Boolean) as HTMLDivElement[];
    rows.forEach(row => {
      row.addEventListener('mousemove', handleMouseMove);
      row.addEventListener('mouseleave', stopScrolling);
    });

    const animate = () => {
      const scrollY = window.scrollY;
      
      rows.forEach(row => {
        const speed = parseFloat(row.getAttribute('data-parallax-speed') || '0');
        row.style.transform = `translateX(${scrollY * speed}px)`;
      });

      if (bg1Ref.current) {
        bg1Ref.current.style.transform = `translate(${scrollY * 0.25}px, ${scrollY * 0.35}px)`;
      }
      if (bg2Ref.current) {
        bg2Ref.current.style.transform = `translate(${-scrollY * 0.18}px, ${-scrollY * 0.25}px)`;
      }
      
      requestAnimationFrame(animate);
    };

    const animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      rows.forEach(row => {
        row.removeEventListener('mousemove', handleMouseMove);
        row.removeEventListener('mouseleave', stopScrolling);
      });
      stopScrolling();
    };
  }, []);


  const PersonCard = ({ person }: { person: Person }) => (
    <div className="relative aspect-square w-[250px] flex-shrink-0 user-select-none group overflow-hidden rounded-md">
      <Image
        src={person.image}
        alt={person.name}
        fill
        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        data-ai-hint={person.imageHint}
        sizes="250px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-0 left-0 p-4 text-white">
        <h3 className="text-lg font-semibold">{person.name}</h3>
        <p className="text-sm leading-snug mt-1 opacity-80">{person.title}</p>
      </div>
    </div>
  );

  return (
    <>
      <div ref={bg1Ref} className="bg-layer-1"></div>
      <div ref={bg2Ref} className="bg-layer-2"></div>
      <div className="relative z-10 overflow-x-hidden">
        <Header />
        <main className="pt-20">
          <div style={{ height: '25vh' }} />
          <div className="text-center py-16 px-4">
            <div className="text-xs tracking-[3px] uppercase font-sans mb-4 text-muted-foreground">{t('people_gallery_discover')}</div>
            <h1 className="text-5xl md:text-6xl text-foreground !font-serif !italic !font-normal !tracking-normal">{t('people_gallery_title')}</h1>
          </div>
          <div className="flex flex-col gap-10">
            <div 
              ref={el => { rowRefs.current[0] = el; }} 
              data-parallax-speed="0.08"
              className="gallery-row-container flex flex-nowrap gap-10 overflow-x-auto overflow-y-hidden px-[50px] py-5 -mx-[50px] transition-transform duration-100 ease-linear"
            >
              {[...people.slice(0, 10), ...people.slice(0, 10)].map((person, personIdx) => (
                <PersonCard key={`${person.id}-row1-${personIdx}`} person={person} />
              ))}
            </div>
            <div 
              ref={el => { rowRefs.current[1] = el; }}
              data-parallax-speed="-0.12"
              className="gallery-row-container flex flex-nowrap gap-10 overflow-x-auto overflow-y-hidden px-[50px] py-5 -mx-[50px] transition-transform duration-100 ease-linear"
            >
              {[...people.slice(10, 20), ...people.slice(10, 20)].map((person, personIdx) => (
                <PersonCard key={`${person.id}-row2-${personIdx}`} person={person} />
              ))}
            </div>
             <div 
              ref={el => { rowRefs.current[2] = el; }} 
              data-parallax-speed="0.10"
              className="gallery-row-container flex flex-nowrap gap-10 overflow-x-auto overflow-y-hidden px-[50px] py-5 -mx-[50px] transition-transform duration-100 ease-linear"
            >
              {[...people.slice(20, 30), ...people.slice(20, 30)].map((person, personIdx) => (
                <PersonCard key={`${person.id}-row3-${personIdx}`} person={person} />
              ))}
            </div>
             <div 
              ref={el => { rowRefs.current[3] = el; }}
              data-parallax-speed="-0.09"
              className="gallery-row-container flex flex-nowrap gap-10 overflow-x-auto overflow-y-hidden px-[50px] py-5 -mx-[50px] transition-transform duration-100 ease-linear"
            >
              {[...people.slice(30, 40), ...people.slice(30, 40)].map((person, personIdx) => (
                <PersonCard key={`${person.id}-row4-${personIdx}`} person={person} />
              ))}
            </div>
          </div>
          <div style={{ height: '25vh' }} />
        </main>
        <Footer />
      </div>
    </>
  );
}

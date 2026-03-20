"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation';

interface MaisonsMenuProps {
  onClose: () => void;
}

export default function MaisonsMenu({ onClose }: MaisonsMenuProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { t } = useTranslation();

  const categories = [
    {
      title: t('footer_fashion_leather'),
      brands: ['Dior', 'Fendi', 'Givenchy', 'Celine'],
      image: PlaceHolderImages.find((img) => img.id === 'maisons-page-dior')!.imageUrl,
      link: '/maisons?category=fashion',
    },
    {
      title: t('footer_wines_spirits'),
      brands: ['Hennessy', 'Dom Pérignon', 'Ardbeg', 'Belvedere'],
      image: PlaceHolderImages.find((img) => img.id === 'maisons-page-hennessy')!.imageUrl,
      link: '/maisons?category=spirits',
    },
    {
      title: t('footer_watches_jewelry'),
      brands: ['TAG Heuer', 'Hublot', 'Dior Joaillerie', 'Fred'],
      image: PlaceHolderImages.find((img) => img.id === 'maisons-page-tagheuer')!.imageUrl,
      link: '/maisons?category=watches',
    },
    {
      title: t('footer_perfumes_cosmetics'),
      brands: ['Parfums Christian Dior', 'Givenchy Beauty', 'Fendi Beauty'],
      image: PlaceHolderImages.find((img) => img.id === 'maisons-page-givenchy')!.imageUrl,
      link: '/maisons?category=perfumes',
    },
    {
      title: t('maisons_category_retail'),
      brands: ['Sephora', 'Ulta Beauty', 'Duty Free'],
      image: PlaceHolderImages.find((img) => img.id === 'maisons-page-sephora')!.imageUrl,
      link: '/maisons?category=retail',
    },
    {
      title: t('maisons_category_other'),
      brands: ['LVMH Travel Retail', 'Luxury Events'],
      image: PlaceHolderImages.find((img) => img.id === 'maisons-page-loropiana')!.imageUrl,
      link: '/maisons?category=other',
    },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="absolute top-full left-0 w-screen max-w-7xl bg-background border-b border-border shadow-lg">
      <div className="relative">
        <div 
          ref={scrollContainerRef}
          className="flex gap-8 px-8 py-12 overflow-x-auto whitespace-nowrap scroll-smooth no-scrollbar"
        >
          {categories.map((category) => (
            <Link key={category.title} href={category.link} onClick={onClose} className="group cursor-pointer flex-shrink-0 w-[200px]">
              <div className="relative h-48 mb-4 overflow-hidden rounded-lg bg-muted">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="200px"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-sm font-sans font-medium tracking-wide mb-3 group-hover:text-accent transition-colors">
                {category.title}
              </h3>
              <ul className="space-y-1">
                {category.brands.slice(0, 3).map((brand) => (
                  <li key={brand} className="text-xs text-muted-foreground group-hover:text-foreground">
                    {brand}
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
        <button 
          onClick={() => scroll('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-background/50 hover:bg-background rounded-full border border-border transition-all"
        >
          <ChevronLeft size={20} />
        </button>
        <button 
          onClick={() => scroll('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-background/50 hover:bg-background rounded-full border border-border transition-all"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}

// Add this to globals.css if it's not there for scrollbar hiding
/*
.no-scrollbar::-webkit-scrollbar {
    display: none;
}
.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
*/

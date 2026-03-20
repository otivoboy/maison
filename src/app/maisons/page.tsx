"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import MaisonCard from '@/components/maison-card';
import { useState, useMemo } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation';
import Image from 'next/image';

type MaisonCategory = 'all' | 'fashion' | 'spirits' | 'watches' | 'perfumes' | 'retail' | 'other';

interface Maison {
  id: string;
  name: string;
  category: MaisonCategory;
  categoryDisplay: string;
  description: string;
  image: string;
  founded: number;
  country: string;
}

const maisonsData: Maison[] = [
  { id: 'dior', name: 'Dior', category: 'fashion', categoryDisplay: 'Fashion & Couture', description: 'House of modern elegance combining timeless craftsmanship with contemporary vision since 1946.', image: PlaceHolderImages.find(p => p.id === 'maisons-page-dior')!.imageUrl, founded: 1946, country: 'France' },
  { id: 'hennessy', name: 'Hennessy', category: 'spirits', categoryDisplay: 'Wines & Spirits', description: 'Master distillers crafting exceptional cognac with uncompromising quality since 1765.', image: PlaceHolderImages.find(p => p.id === 'maisons-page-hennessy')!.imageUrl, founded: 1765, country: 'France' },
  { id: 'celine', name: 'Céline', category: 'fashion', categoryDisplay: 'Fashion & Leather', description: 'Minimalist design meeting exceptional leather artisanship in Paris since 1945.', image: PlaceHolderImages.find(p => p.id === 'maisons-page-celine')!.imageUrl, founded: 1945, country: 'France' },
  { id: 'fendi', name: 'Fendi', category: 'fashion', categoryDisplay: 'Fashion & Leather', description: 'Roman heritage and contemporary innovation in perfect harmony since 1925.', image: PlaceHolderImages.find(p => p.id === 'maisons-page-fendi')!.imageUrl, founded: 1925, country: 'Italy' },
  { id: 'celine-watches', name: 'TAG Heuer', category: 'watches', categoryDisplay: 'Watches & Jewelry', description: 'Precision timekeeping and Swiss watchmaking excellence since 1860.', image: PlaceHolderImages.find(p => p.id === 'maisons-page-tagheuer')!.imageUrl, founded: 1860, country: 'Switzerland' },
  { id: 'parfums', name: 'Givenchy Beauty', category: 'perfumes', categoryDisplay: 'Perfumes & Cosmetics', description: 'Sophisticated fragrances and beauty products embodying elegance and innovation.', image: PlaceHolderImages.find(p => p.id === 'maisons-page-givenchy')!.imageUrl, founded: 1952, country: 'France' },
  { id: 'sephora', name: 'Sephora', category: 'retail', categoryDisplay: 'Selective Retailing', description: 'Global destination for premium beauty and fragrance since 1969.', image: PlaceHolderImages.find(p => p.id === 'maisons-page-sephora')!.imageUrl, founded: 1969, country: 'France' },
  { id: 'loro-piana', name: 'Loro Piana', category: 'fashion', categoryDisplay: 'Fashion & Leather', description: 'Finest natural materials and uncompromising quality in luxury fashion.', image: PlaceHolderImages.find(p => p.id === 'maisons-page-loropiana')!.imageUrl, founded: 1924, country: 'Italy' },
];

export default function MaisonsPage() {
  const [selectedCategory, setSelectedCategory] = useState<MaisonCategory>('all');
  const { t } = useTranslation();

  const categories: { value: MaisonCategory; label: string }[] = [
    { value: 'all', label: t('maisons_category_all') },
    { value: 'fashion', label: t('maisons_category_fashion') },
    { value: 'spirits', label: t('maisons_category_spirits') },
    { value: 'watches', label: t('maisons_category_watches') },
    { value: 'perfumes', label: t('maisons_category_perfumes') },
    { value: 'retail', label: t('maisons_category_retail') },
  ];

  const filteredMaisons = useMemo(() => {
    if (selectedCategory === 'all') return maisonsData;
    return maisonsData.filter((m) => m.category === selectedCategory);
  }, [selectedCategory]);

  const pageImage = PlaceHolderImages.find(p => p.id === 'maisons-hero');

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="relative h-96">
          {pageImage && (
            <Image
              src={pageImage.imageUrl}
              alt={t('maisons_title')}
              fill
              className="w-full h-full object-cover"
              priority
              data-ai-hint={pageImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
            <div className="section-max-width px-4">
              <h1 className="text-5xl md:text-7xl font-bold mb-4">{t('maisons_title')}</h1>
              <p className="text-xl opacity-80 max-w-2xl mx-auto">
                {t('maisons_subtitle')}
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding py-8 bg-muted border-b border-border sticky top-20 z-30">
          <div className="section-max-width">
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-6 py-2 rounded-md font-sans text-sm tracking-wide uppercase transition-all ${
                    selectedCategory === cat.value
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-background border border-border text-foreground hover:border-foreground/80'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {filteredMaisons.map((maison) => (
                <MaisonCard
                  key={maison.id}
                  id={maison.id}
                  name={maison.name}
                  category={maison.categoryDisplay}
                  description={maison.description}
                  image={maison.image}
                />
              ))}
            </div>

            {filteredMaisons.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">{t('maisons_no_results')}</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import SectionTitle from '@/components/section-title';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';

// ---------------------------------------
// STEP 1 — Base maisons (NO references)
// ---------------------------------------
const baseMaisons = {
  dior: {
    name: 'Christian Dior',
    founded: 1946,
    country: 'France',
    category: 'Fashion & Couture',
    description:
      'A house built on the principle of giving pleasure to women. Since its foundation in 1946, Dior has represented an ideal of refined elegance and timeless beauty.',
    longDescription: `Christian Dior revolutionized fashion with the "New Look" in 1947, introducing an era of femininity and elegance. Today, the house continues this tradition through haute couture, ready-to-wear, and accessories that embody the values of innovation and beauty.`,
    image: PlaceHolderImages.find(p => p.id === 'maison-detail-dior')!.imageUrl,
    imageHint: PlaceHolderImages.find(p => p.id === 'maison-detail-dior')!.imageHint,
    highlights: [
      'Pioneered the "New Look" silhouette',
      'Global presence with 250+ boutiques',
      'Haute couture and ready-to-wear collections',
      'Award-winning fragrances and beauty products',
    ],
  },

  hennessy: {
    name: 'Hennessy',
    founded: 1765,
    country: 'France',
    category: 'Wines & Spirits',
    description:
      "The world's finest cognac, crafted with uncompromising attention to detail. For over 250 years, Hennessy has been the benchmark of excellence in spirits.",
    longDescription: `Founded in 1765, Hennessy is the world's most-sold cognac and continues to set the standard for quality. Each bottle represents generations of expertise and dedication to the art of distillation and aging.`,
    image: PlaceHolderImages.find(p => p.id === 'maison-detail-hennessy')!.imageUrl,
    imageHint: PlaceHolderImages.find(p => p.id === 'maison-detail-hennessy')!.imageHint,
    highlights: [
      'Over 250 years of heritage',
      'Master blenders crafting exceptional cognac',
      'Heritage vineyard collections',
      'Global ambassador of French craftsmanship',
    ],
  },

  celine: {
    name: 'Céline',
    founded: 1945,
    country: 'France',
    category: 'Fashion & Leather',
    description:
      'Minimalist elegance and impeccable craftsmanship define Céline. Since 1945, the maison has specialized in leather goods and ready-to-wear of exceptional quality.',
    longDescription: `Céline was founded by Céline Vipiana to showcase the finest Italian leather. Under the creative direction of Hedi Slimane, the house has evolved into a symbol of modern minimalism and refined aesthetics.`,
    image: PlaceHolderImages.find(p => p.id === 'maison-detail-celine')!.imageUrl,
    imageHint: PlaceHolderImages.find(p => p.id === 'maison-detail-celine')!.imageHint,
    highlights: [
      'Iconic handbag designs',
      'Premium Italian leather selection',
      'Minimalist aesthetic',
      'Exclusive ready-to-wear collections',
    ],
  },
};

// ---------------------------------------
// STEP 2 — Extended maisons (safe references)
// ---------------------------------------
const maisonsData: Record<string, any> = {
  ...baseMaisons,

  fendi: {
    ...baseMaisons.dior,
    name: 'Fendi',
    image: PlaceHolderImages.find(p => p.id === 'maison-detail-dior')!.imageUrl,
  },

  'celine-watches': {
    ...baseMaisons.celine,
    name: 'Tag Heuer',
    image: PlaceHolderImages.find(p => p.id === 'maison-detail-celine')!.imageUrl,
  },

  parfums: {
    ...baseMaisons.dior,
    name: 'Givenchy Beauty',
    image: PlaceHolderImages.find(p => p.id === 'maison-detail-dior')!.imageUrl,
  },

  sephora: {
    ...baseMaisons.dior,
    name: 'Sephora',
    image: PlaceHolderImages.find(p => p.id === 'maison-detail-dior')!.imageUrl,
  },

  'loro-piana': {
    ...baseMaisons.celine,
    name: 'Loro Piana',
    image: PlaceHolderImages.find(p => p.id === 'maison-detail-celine')!.imageUrl,
  },
};

export default function MaisonDetailPage({ params }: { params: { id: string } }) {
  const maison = maisonsData[params.id] || maisonsData.dior;
  const { t } = useTranslation();

  const relatedMaisons = Object.entries(maisonsData)
    .filter(([id]) => id !== params.id)
    .slice(0, 3)
    .map(([id, m]) => ({ id, ...m }));

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="py-8 bg-muted">
          <div className="section-max-width">
            <Link
              href="/maisons"
              className="flex items-center gap-2 text-accent hover:text-foreground transition-colors"
            >
              <ArrowLeft size={18} />
              <span className="font-sans tracking-widest uppercase text-sm">
                {t('maison_detail_back_button')}
              </span>
            </Link>
          </div>
        </section>

        <section className="relative h-96 md:h-[500px]">
          <Image
            src={maison.image}
            alt={maison.name}
            fill
            className="w-full h-full object-cover"
            data-ai-hint={maison.imageHint}
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 flex items-end">
            <div className="section-max-width w-full pb-12">
              <h1 className="text-white mb-4">{maison.name}</h1>
              <p className="text-xl text-white/90">
                {t('maison_detail_established')} {maison.founded}
              </p>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <div className="mb-12">
                  <h2 className="text-3xl mb-6">{maison.description}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {maison.longDescription}
                  </p>
                </div>

                <div className="py-8 border-t border-border">
                  <h3 className="text-2xl mb-6">{t('maison_detail_legacy_title')}</h3>
                  <ul className="space-y-4">
                    {maison.highlights.map((highlight: string, i: number) => (
                      <li key={i} className="flex gap-4 items-start">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:border-l lg:border-border lg:pl-8">
                <div className="mb-8">
                  <p className="text-xs font-sans tracking-widest uppercase text-accent mb-2">
                    {t('maison_detail_category')}
                  </p>
                  <p className="text-lg">{maison.category}</p>
                </div>

                <div className="mb-8">
                  <p className="text-xs font-sans tracking-widest uppercase text-accent mb-2">
                    {t('maison_detail_founded')}
                  </p>
                  <p className="text-lg">{maison.founded}</p>
                </div>

                <div className="mb-8">
                  <p className="text-xs font-sans tracking-widest uppercase text-accent mb-2">
                    {t('maison_detail_hq')}
                  </p>
                  <p className="text-lg">{maison.country}</p>
                </div>

                <Button className="btn-luxury w-full">
                  {t('maison_detail_visit_button')}
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title={t('maison_detail_related_title')} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedMaisons.map((m: any) => (
                <Link key={m.id} href={`/maisons/${m.id}`} className="group">
                  <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={m.imageHint}
                    />
                  </div>
                  <h3 className="text-xl group-hover:text-accent transition-colors">
                    {m.name}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

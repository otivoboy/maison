"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import HeroSection from '@/components/hero-section';
import MaisonCard from '@/components/maison-card';
import KPICard from '@/components/kpi-card';
import SectionTitle from '@/components/section-title';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';

export default function HomePage() {
  const { t } = useTranslation();

  const heroSlides = [
    {
      id: 1,
      title: "Crafting Excellence",
      subtitle: "Across generations of heritage and innovation",
      image: "/images/leather-workshop.jpg",
      imageHint: "Leather workshop artisans at work",
      cta: "Explore Our Legacy",
      ctaLink: "/group",
    },
    {
      id: 2,
      title: "The Art of Refinement",
      subtitle: "Discover our finest collections",
      image: "/images/fashion-showcase.jpg",
      imageHint: "Fashion models on a runway",
      cta: "Discover Collections",
      ctaLink: "/maisons",
    },
    {
      id: 3,
      title: "Sustainable Luxury",
      subtitle: "Building a better future responsibly",
      image: "/images/sustainable-materials.jpg",
      imageHint: "Close-up of sustainable materials",
      cta: "Learn About Commitments",
      ctaLink: "/commitments",
    },
    {
      id: 4,
      title: "The Spirit of Cognac",
      subtitle: "Savor the art of distillation",
      image: "/images/cognac-cellar.jpg",
      imageHint: "Cognac barrels aging in a cellar",
      cta: "Taste the Tradition",
      ctaLink: "/maisons?category=spirits",
    },
    {
      id: 5,
      title: "Radiant Creations",
      subtitle: "Explore exquisite perfumes and jewelry",
      image: "/images/perfume-jewelry.jpg",
      imageHint: "Perfume bottles and jewelry on display",
      cta: "Adorn Yourself",
      ctaLink: "/maisons?category=perfumes",
    },
  ];

  const featuredMaisons = [
    {
      id: 'dior',
      name: 'Dior',
      category: t('maison_category_fashion_couture'),
      description: t('maison_desc_dior'),
      image: PlaceHolderImages.find((img) => img.id === 'maison-dior')!.imageUrl,
    },
    {
      id: 'hennessy',
      name: 'Hennessy',
      category: t('maison_category_wines_spirits'),
      description: t('maison_desc_hennessy'),
      image: PlaceHolderImages.find((img) => img.id === 'maison-hennessy')!.imageUrl,
    },
    {
      id: 'celine',
      name: 'Céline',
      category: t('maison_category_fashion_leather'),
      description: t('maison_desc_celine'),
      image: PlaceHolderImages.find((img) => img.id === 'maison-celine')!.imageUrl,
    },
    {
      id: 'fendi',
      name: 'Fendi',
      category: t('maison_category_fashion_leather'),
      description: t('maison_desc_fendi'),
      image: PlaceHolderImages.find((img) => img.id === 'maison-fendi')!.imageUrl,
    },
  ];

  const commitments = [
    {
      title: t('home_commitment1_title'),
      description: t('home_commitment1_desc'),
      image: PlaceHolderImages.find((img) => img.id === 'commitment-artisanal')!,
    },
    {
      title: t('home_commitment2_title'),
      description: t('home_commitment2_desc'),
      image: PlaceHolderImages.find((img) => img.id === 'commitment-environmental')!,
    },
    {
      title: t('home_commitment3_title'),
      description: t('home_commitment3_desc'),
      image: PlaceHolderImages.find((img) => img.id === 'commitment-cultural')!,
    },
  ];

  const latestNews = [
    {
      title: t('home_news1_title'),
      date: t('home_news1_date'),
      category: t('home_news1_category'),
    },
    {
      title: t('home_news2_title'),
      date: t('home_news2_date'),
      category: t('home_news2_category'),
    },
    {
      title: t('home_news3_title'),
      date: t('home_news3_date'),
      category: t('home_news3_category'),
    },
  ];

  return (
    <>
      <Header />
      <main>
        <HeroSection slides={heroSlides} />

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title={t('home_numbers_title')} subtitle={t('home_numbers_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <KPICard label={t('home_kpi_revenue')} value={200} unit="B€" />
              <KPICard label={t('home_kpi_countries')} value={75} unit="+" />
              <KPICard label={t('home_kpi_employees')} value={190000} unit="+" />
              <KPICard label={t('home_kpi_maisons')} value={75} unit="+" />
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <SectionTitle title={t('home_maisons_title')} subtitle={t('home_maisons_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {featuredMaisons.map((maison) => (
                <MaisonCard key={maison.id} {...maison} />
              ))}
            </div>
            <div className="text-center">
              <Link href="/maisons" className="btn-luxury">
                {t('home_maisons_cta')}
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding bg-primary text-primary-foreground">
          <div className="section-max-width">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl mb-6">{t('home_excellence_title')}</h2>
                <p className="text-lg opacity-80 mb-4 leading-relaxed">
                  {t('home_excellence_desc1')}
                </p>
                <p className="text-lg opacity-80 mb-8 leading-relaxed">
                  {t('home_excellence_desc2')}
                </p>
                <Link href="/group" className="btn-gold inline-block">
                  {t('home_excellence_cta')}
                </Link>
              </div>
              <div className="relative h-96 md:h-[500px]">
                <Image
                  src={PlaceHolderImages.find((img) => img.id === 'home-heritage')!.imageUrl}
                  alt="Heritage"
                  fill
                  className="object-cover rounded-lg"
                  data-ai-hint={PlaceHolderImages.find((img) => img.id === 'home-heritage')!.imageHint}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <SectionTitle title={t('home_commitments_title')} subtitle={t('home_commitments_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {commitments.map((commitment, index) => (
                <div key={index} className="group">
                  <div className="h-64 bg-muted rounded-lg mb-4 overflow-hidden relative">
                    <Image
                      src={commitment.image.imageUrl}
                      alt={commitment.title}
                      fill
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      data-ai-hint={commitment.image.imageHint}
                    />
                  </div>
                  <h3 className="text-2xl mb-2">{commitment.title}</h3>
                  <p className="text-muted-foreground">{commitment.description}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link href="/commitments" className="btn-luxury">
                {t('home_commitments_cta')}
              </Link>
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl md:text-5xl mb-2">{t('home_news_title')}</h2>
                <p className="text-muted-foreground">{t('home_news_subtitle')}</p>
              </div>
              <Link
                href="/blog"
                className="hidden md:flex items-center gap-2 text-accent hover:gap-4 transition-all font-sans tracking-widest uppercase text-sm"
              >
                {t('home_news_cta')} <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {latestNews.map((news, index) => (
                <article key={index} className="group cursor-pointer">
                  <p className="text-xs font-sans tracking-widest uppercase text-accent mb-3">{news.category}</p>
                  <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{news.title}</h3>
                  <p className="text-sm text-muted-foreground">{news.date}</p>
                </article>
              ))}
            </div>
            <Link href="/blog" className="md:hidden btn-luxury">
              {t('home_news_cta')}
            </Link>
          </div>
        </section>

        <section className="section-padding bg-accent text-accent-foreground">
          <div className="section-max-width text-center">
            <h2 className="text-4xl md:text-5xl mb-6">{t('home_experience_title')}</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              {t('home_experience_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3 font-sans text-sm tracking-widest uppercase border-2 border-accent-foreground text-accent-foreground bg-transparent hover:bg-accent-foreground hover:text-accent transition-all"
              >
                {t('home_experience_cta_contact')}
              </Link>
              <button className="px-8 py-3 font-sans text-sm tracking-widest uppercase bg-accent-foreground text-accent hover:opacity-90 transition-opacity">
                {t('home_experience_cta_subscribe')}
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

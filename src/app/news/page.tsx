"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { Calendar } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';

type NewsCategory = 'all' | 'culture' | 'sustainability' | 'business' | 'awards';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: NewsCategory;
  categoryDisplay: string;
  image: string;
  imageHint: string;
  readTime: number;
}

const newsData: NewsArticle[] = [
  { id: '1', title: 'New Exhibition Opens at Paris Gallery', excerpt: 'A groundbreaking exhibition celebrating 70 years of design excellence and cultural impact.', date: '2024-11-15', category: 'culture', categoryDisplay: 'Culture', image: PlaceHolderImages.find(p => p.id === 'news-exhibition')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'news-exhibition')!.imageHint, readTime: 5 },
  { id: '2', title: 'Sustainability Report: Carbon Neutral by 2030', excerpt: 'We announce significant progress toward our environmental goals with new initiatives.', date: '2024-10-20', category: 'sustainability', categoryDisplay: 'Sustainability', image: PlaceHolderImages.find(p => p.id === 'news-sustainability')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'news-sustainability')!.imageHint, readTime: 8 },
  { id: '3', title: 'Maison Collective Named Best Employer', excerpt: 'Recognition for our commitment to employee development and workplace culture.', date: '2024-09-10', category: 'awards', categoryDisplay: 'Awards', image: PlaceHolderImages.find(p => p.id === 'news-employer')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'news-employer')!.imageHint, readTime: 4 },
  { id: '4', title: 'Expanding into Asian Markets', excerpt: 'Strategic partnerships mark our largest expansion into Asia Pacific region.', date: '2024-08-05', category: 'business', categoryDisplay: 'Business', image: PlaceHolderImages.find(p => p.id === 'news-expansion')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'news-expansion')!.imageHint, readTime: 6 },
  { id: '5', title: 'Heritage Craft Initiative Launches', excerpt: 'New program supporting traditional artisans and preserving centuries-old techniques.', date: '2024-07-12', category: 'culture', categoryDisplay: 'Culture', image: PlaceHolderImages.find(p => p.id === 'news-heritage')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'news-heritage')!.imageHint, readTime: 7 },
  { id: '6', title: 'Record Financial Results', excerpt: 'Strong performance across all divisions driven by innovation and global demand.', date: '2024-06-18', category: 'business', categoryDisplay: 'Business', image: PlaceHolderImages.find(p => p.id === 'news-financials')!.imageUrl, imageHint: PlaceHolderImages.find(p => p.id === 'news-financials')!.imageHint, readTime: 5 },
];

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('all');
  const { t } = useTranslation();

  const categories: { value: NewsCategory; label: string }[] = [
    { value: 'all', label: t('news_category_all') },
    { value: 'culture', label: t('news_category_culture') },
    { value: 'sustainability', label: t('news_category_sustainability') },
    { value: 'business', label: t('news_category_business') },
    { value: 'awards', label: t('news_category_awards') },
  ];

  const filteredNews = useMemo(() => {
    if (selectedCategory === 'all') return newsData;
    return newsData.filter((n) => n.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="section-max-width">
            <h1 className="mb-4">{t('news_title')}</h1>
            <p className="text-xl opacity-80 max-w-2xl">{t('news_subtitle')}</p>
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
            <div className="space-y-12">
              {filteredNews.map((article, index) => (
                <article
                  key={article.id}
                  className={`group grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 ${
                    index !== filteredNews.length - 1 ? 'border-b border-border' : ''
                  }`}
                >
                  <Link href={`/blog/${article.id.replace(/ /g, '-').toLowerCase()}`} className="md:col-span-1 block">
                    <div className="relative h-64 md:h-full overflow-hidden rounded-lg">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        data-ai-hint={article.imageHint}
                      />
                    </div>
                  </Link>

                  <div className="md:col-span-2">
                    <p className="text-xs font-sans tracking-widest uppercase text-accent mb-3">{article.categoryDisplay}</p>
                    <Link href={`/blog/${article.id.replace(/ /g, '-').toLowerCase()}`}>
                      <h3 className="text-2xl md:text-3xl mb-3 group-hover:text-accent transition-colors">{article.title}</h3>
                    </Link>
                    <p className="text-muted-foreground leading-relaxed mb-6">{article.excerpt}</p>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        {new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                      <span>{article.readTime} {t('news_read_time')}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredNews.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">{t('news_no_articles')}</p>
              </div>
            )}
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width max-w-2xl mx-auto text-center">
            <h2 className="text-3xl mb-4">{t('news_subscribe_title')}</h2>
            <p className="text-muted-foreground mb-8">{t('news_subscribe_desc')}</p>
            <form className="flex flex-col sm:flex-row gap-3">
              <Input type="email" placeholder={t('news_subscribe_placeholder')} className="flex-1" />
              <Button type="submit" className="btn-gold">{t('news_subscribe_button')}</Button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { Calendar } from 'lucide-react';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/use-translation';
import { newsData, NewsArticle } from '@/lib/blog-posts';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type NewsCategory = 'all' | 'culture' | 'sustainability' | 'business' | 'awards';

export default function BlogPage() {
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
    const allArticles = newsData.map(article => ({
      ...article,
      title: t(article.titleKey),
      excerpt: t(article.excerptKey),
      categoryDisplay: t(article.categoryDisplayKey),
    }));

    if (selectedCategory === 'all') return allArticles;
    return allArticles.filter((n) => n.category === selectedCategory);
  }, [selectedCategory, t]);

  const pageImage = PlaceHolderImages.find(p => p.id === 'blog-hero');

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="relative h-96">
          {pageImage && (
            <Image
              src={pageImage.imageUrl}
              alt={t('news_title')}
              fill
              className="w-full h-full object-cover"
              priority
              data-ai-hint={pageImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
            <div className="section-max-width px-4">
              <h1 className="text-5xl md:text-7xl font-bold mb-4">{t('news_title')}</h1>
              <p className="text-xl opacity-80 max-w-2xl mx-auto">{t('news_subtitle')}</p>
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
            <div className="space-y-12">
              {filteredNews.map((article, index) => (
                <article
                  key={article.id}
                  className={`group grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 ${
                    index !== filteredNews.length - 1 ? 'border-b border-border' : ''
                  }`}
                >
                  <Link href={`/blog/${article.id}`} className="md:col-span-1 block">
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
                    <Link href={`/blog/${article.id}`}>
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

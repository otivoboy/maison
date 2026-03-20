"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import { notFound } from 'next/navigation';
import { Calendar, Clock } from 'lucide-react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { newsData } from '@/lib/blog-posts';

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const { t } = useTranslation();
  const articleData = newsData.find((p) => p.id === params.slug);

  if (!articleData) {
    notFound();
  }

  const article = {
    title: t(articleData.titleKey),
    categoryDisplay: t(articleData.categoryDisplayKey),
    content: t(articleData.contentKey),
    image: articleData.image,
    imageHint: articleData.imageHint,
    date: articleData.date,
    readTime: articleData.readTime,
  }

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="relative h-64 md:h-96">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            priority
            data-ai-hint={article.imageHint}
          />
          <div className="absolute inset-0 bg-black/40" />
        </section>

        <section className="section-padding">
          <div className="section-max-width max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-sm font-sans tracking-widest uppercase text-accent mb-4">{article.categoryDisplay}</p>
              <h1 className="mb-4">{article.title}</h1>
              <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  {new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{article.readTime} {t('news_read_time')}</span>
                </div>
              </div>
            </div>

            <article 
              className="prose prose-lg dark:prose-invert max-w-none mx-auto
                         prose-p:text-muted-foreground prose-p:leading-relaxed
                         prose-headings:text-foreground"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

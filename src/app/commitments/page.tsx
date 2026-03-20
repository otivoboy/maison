"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import SectionTitle from '@/components/section-title';
import { BarChart3, Leaf, Heart } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from '@/components/ui/progress';
import { useTranslation } from '@/hooks/use-translation';

export default function CommitmentsPage() {
  const { t } = useTranslation();

  const environmentalMetrics = [
    { label: t('commitments_metric_carbon'), current: 35, goal: 50, unit: '%' },
    { label: t('commitments_metric_renewable'), current: 65, goal: 100, unit: '%' },
    { label: t('commitments_metric_waste'), current: 72, goal: 100, unit: '%' },
    { label: t('commitments_metric_water'), current: 28, goal: 50, unit: '%' },
  ];

  const pageImage = PlaceHolderImages.find(p => p.id === 'commitments-hero');

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="relative h-96">
          {pageImage && (
            <Image
              src={pageImage.imageUrl}
              alt={t('commitments_title')}
              fill
              className="w-full h-full object-cover"
              priority
              data-ai-hint={pageImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
            <div className="section-max-width px-4">
              <h1 className="text-5xl md:text-7xl font-bold mb-4">{t('commitments_title')}</h1>
              <p className="text-xl opacity-80 max-w-2xl mx-auto">{t('commitments_subtitle')}</p>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="flex gap-4 items-center">
                <Leaf className="text-accent flex-shrink-0" size={32} />
                <div>
                  <h3 className="text-lg mb-2">{t('commitments_pillar_environment_title')}</h3>
                  <p className="text-muted-foreground">{t('commitments_pillar_environment_desc')}</p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <Heart className="text-accent flex-shrink-0" size={32} />
                <div>
                  <h3 className="text-lg mb-2">{t('commitments_pillar_people_title')}</h3>
                  <p className="text-muted-foreground">{t('commitments_pillar_people_desc')}</p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <BarChart3 className="text-accent flex-shrink-0" size={32} />
                <div>
                  <h3 className="text-lg mb-2">{t('commitments_pillar_governance_title')}</h3>
                  <p className="text-muted-foreground">{t('commitments_pillar_governance_desc')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title="LIFE 360" subtitle={t('commitments_life360_subtitle')} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {t('commitments_life360_desc')}
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    t('commitments_life360_item1'),
                    t('commitments_life360_item2'),
                    t('commitments_life360_item3'),
                    t('commitments_life360_item4'),
                    t('commitments_life360_item5'),
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-96">
                <Image
                  src={PlaceHolderImages.find((p) => p.id === 'commitments-life360')!.imageUrl}
                  alt="LIFE 360"
                  fill
                  className="w-full h-full object-cover rounded-lg"
                  data-ai-hint={PlaceHolderImages.find((p) => p.id === 'commitments-life360')!.imageHint}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <SectionTitle title={t('commitments_progress_title')} subtitle={t('commitments_progress_subtitle')} />
            <div className="space-y-8">
              {environmentalMetrics.map((metric, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span>{metric.label}</span>
                    <span className="text-accent">
                      {metric.current}
                      {metric.unit} / {metric.goal}
                      {metric.unit}
                    </span>
                  </div>
                  <Progress value={(metric.current / metric.goal) * 100} className="h-2" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title={t('commitments_social_title')} subtitle={t('commitments_social_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl mb-4">{t('commitments_artisan_title')}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t('commitments_artisan_desc')}
                </p>
                <div className="space-y-3">
                  <p className="flex justify-between"><span>{t('commitments_artisan_stat1_label')}:</span> <strong>10,000+</strong></p>
                  <p className="flex justify-between"><span>{t('commitments_artisan_stat2_label')}:</span> <strong>50</strong></p>
                  <p className="flex justify-between"><span>{t('commitments_artisan_stat3_label')}:</span> <strong>+15%</strong></p>
                </div>
              </div>
              <div className="relative h-96">
                <Image
                  src={PlaceHolderImages.find((p) => p.id === 'commitments-artisan')!.imageUrl}
                  alt="Artisan Support"
                  fill
                  className="w-full h-full object-cover rounded-lg"
                  data-ai-hint={PlaceHolderImages.find((p) => p.id === 'commitments-artisan')!.imageHint}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <SectionTitle title={t('commitments_cultural_title')} subtitle={t('commitments_cultural_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: t('commitments_cultural_item1_title'), description: t('commitments_cultural_item1_desc'), stat: '25+', statLabel: t('commitments_cultural_item1_stat') },
                { title: t('commitments_cultural_item2_title'), description: t('commitments_cultural_item2_desc'), stat: '500+', statLabel: t('commitments_cultural_item2_stat') },
                { title: t('commitments_cultural_item3_title'), description: t('commitments_cultural_item3_desc'), stat: '100+', statLabel: t('commitments_cultural_item3_stat') },
              ].map((item, i) => (
                <div key={i} className="border border-border rounded-lg p-8">
                  <h3 className="text-xl mb-2">{item.title}</h3>
                  <p className="text-muted-foreground mb-6 h-16">{item.description}</p>
                  <div className="text-center pt-4 border-t border-border">
                    <p className="text-3xl text-accent mb-1">{item.stat}</p>
                    <p className="text-xs font-sans tracking-widest uppercase">{item.statLabel}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-primary text-primary-foreground">
          <div className="section-max-width text-center">
            <h2 className="text-4xl mb-8">{t('commitments_reports_title')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: t('commitments_report1_title'), size: '12 MB' },
                { title: t('commitments_report2_title'), size: '8 MB' },
                { title: t('commitments_report3_title'), size: '5 MB' },
              ].map((report, i) => (
                <button
                  key={i}
                  className="p-6 bg-primary-foreground/10 hover:bg-primary-foreground/20 rounded-lg transition-colors text-left w-full"
                >
                  <p className="font-light mb-2">{report.title}</p>
                  <p className="text-sm opacity-70">PDF • {report.size}</p>
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

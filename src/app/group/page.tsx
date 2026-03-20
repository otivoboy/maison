"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import KPICard from '@/components/kpi-card';
import SectionTitle from '@/components/section-title';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation';

export default function GroupPage() {
  const { t } = useTranslation();

  const leadership = [
    { name: 'Otivo Boy', title: t('group_leader1_title'), image: PlaceHolderImages.find((p) => p.id === 'group-leader-1')! },
    { name: 'Stephen Peter', title: t('group_leader2_title'), image: PlaceHolderImages.find((p) => p.id === 'group-leader-2')! },
    { name: 'Delphine Arnault', title: t('group_leader3_title'), image: PlaceHolderImages.find((p) => p.id === 'group-leader-3')! },
    { name: 'Nderitu Mwas', title: t('group_leader4_title'), image: PlaceHolderImages.find((p) => p.id === 'group-leader-4')! },
  ];

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="relative h-96 md:h-[500px]">
          <Image
            src={PlaceHolderImages.find((p) => p.id === 'group-hero')!.imageUrl}
            alt="Maison Collective"
            fill
            className="w-full h-full object-cover"
            priority
            data-ai-hint={PlaceHolderImages.find((p) => p.id === 'group-hero')!.imageHint}
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-5xl md:text-7xl font-bold mb-4">{t('group_title')}</h1>
              <p className="text-xl opacity-90">{t('group_subtitle')}</p>
            </div>
          </div>
        </section>

        <section className="section-padding bg-primary text-primary-foreground">
          <div className="section-max-width max-w-3xl">
            <h2 className="text-4xl mb-8">{t('group_mission_title')}</h2>
            <p className="text-xl leading-relaxed opacity-90 mb-6">
              {t('group_mission_desc1')}
            </p>
            <p className="text-xl leading-relaxed opacity-90">
              {t('group_mission_desc2')}
            </p>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title={t('group_numbers_title')} subtitle={t('group_numbers_subtitle')} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <KPICard label={t('group_kpi_revenue')} value={200} unit="B€" />
              <KPICard label={t('group_kpi_countries')} value={75} unit="+" />
              <KPICard label={t('group_kpi_employees')} value={190000} unit="+" />
              <KPICard label={t('group_kpi_maisons')} value={75} unit="+" />
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <SectionTitle title={t('group_model_title')} subtitle={t('group_model_subtitle')} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  {t('group_model_desc')}
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    t('group_model_item1'),
                    t('group_model_item2'),
                    t('group_model_item3'),
                    t('group_model_item4'),
                    t('group_model_item5'),
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-96">
                <Image
                  src={PlaceHolderImages.find((p) => p.id === 'group-model')!.imageUrl}
                  alt="Our Model"
                  fill
                  className="w-full h-full object-cover rounded-lg"
                  data-ai-hint={PlaceHolderImages.find((p) => p.id === 'group-model')!.imageHint}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title={t('group_pillars_title')} subtitle={t('group_pillars_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { title: t('group_pillar1_title'), description: t('group_pillar1_desc') },
                { title: t('group_pillar2_title'), description: t('group_pillar2_desc') },
                { title: t('group_pillar3_title'), description: t('group_pillar3_desc') },
                { title: t('group_pillar4_title'), description: t('group_pillar4_desc') },
                { title: t('group_pillar5_title'), description: t('group_pillar5_desc') },
              ].map((pillar, i) => (
                <div key={i} className="text-center p-4">
                  <div className="w-16 h-16 bg-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-xl text-accent-foreground">{i + 1}</span>
                  </div>
                  <h3 className="text-lg mb-2">{pillar.title}</h3>
                  <p className="text-sm text-muted-foreground">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <SectionTitle title={t('group_journey_title')} subtitle={t('group_journey_subtitle')} />
            <div className="relative pl-8">
               <div className="absolute left-0 top-0 bottom-0 w-px bg-border ml-[11px]"/>
               {[
                { year: 1854, title: t('group_milestone1_title'), description: t('group_milestone1_desc') },
                { year: 1900, title: t('group_milestone2_title'), description: t('group_milestone2_desc') },
                { year: 1987, title: t('group_milestone3_title'), description: t('group_milestone3_desc') },
                { year: 2000, title: t('group_milestone4_title'), description: t('group_milestone4_desc') },
                { year: 2020, title: t('group_milestone5_title'), description: t('group_milestone5_desc') },
              ].map((milestone, i) => (
                <div key={i} className="flex gap-8 items-start relative mb-12">
                   <div className="absolute left-0 top-1.5 w-6 h-6 bg-accent rounded-full border-4 border-background" />
                  <div className="flex-1 pl-8">
                    <p className="text-sm text-muted-foreground mb-1">{milestone.year}</p>
                    <h3 className="text-2xl mb-2">{milestone.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title={t('group_leadership_title')} subtitle={t('group_leadership_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {leadership.map((leader, i) => (
                <div key={i} className="text-center group cursor-pointer">
                  <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                    <Image
                      src={leader.image.imageUrl}
                      alt={leader.name}
                      fill
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                       data-ai-hint={leader.image.imageHint}
                    />
                  </div>
                  <h3 className="text-lg mb-1">{leader.name}</h3>
                  <p className="text-sm text-accent tracking-widest uppercase">{leader.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

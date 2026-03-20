"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import SectionTitle from '@/components/section-title';
import { useState, useMemo, useEffect } from 'react';
import { Search, MapPin, Briefcase } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { optimizeApplicationButtonDisplay } from '@/ai/flows/optimize-application-button-display';
import { useTranslation } from '@/hooks/use-translation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';


interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
}

const jobOpenings: JobOpening[] = [
  {
    id: '1',
    title: 'Senior Fashion Designer',
    department: 'Design',
    location: 'Paris, France',
    type: 'Full-time',
  },
  {
    id: '2',
    title: 'Digital Marketing Manager',
    department: 'Marketing',
    location: 'New York, USA',
    type: 'Full-time',
  },
  {
    id: '3',
    title: 'Sustainability Consultant',
    department: 'Sustainability',
    location: 'London, UK',
    type: 'Full-time',
  },
  {
    id: '4',
    title: 'Retail Store Manager',
    department: 'Retail',
    location: 'Tokyo, Japan',
    type: 'Full-time',
  },
  {
    id: '5',
    title: 'Supply Chain Analyst',
    department: 'Operations',
    location: 'Singapore',
    type: 'Full-time',
  },
  {
    id: '6',
    title: 'Luxury Brand Ambassador',
    department: 'Sales',
    location: 'Dubai, UAE',
    type: 'Full-time',
  },
];

const departments = ['Design', 'Marketing', 'Sustainability', 'Retail', 'Operations', 'Sales'];

export default function CareersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [applyButtonVisible, setApplyButtonVisible] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        const pageContentSummary = `Job listings page with ${jobOpenings.length} openings. Departments include Design, Marketing, etc. User is likely looking for a job.`;
        const userActionsSummary = "User has been on the careers page for a few seconds, potentially scrolling through the culture and benefits sections before reaching the job list.";

        const result = await optimizeApplicationButtonDisplay({
          pageContent: pageContentSummary,
          userActions: userActionsSummary,
        });

        if (result.displayMoment === 'immediate') {
          setApplyButtonVisible(true);
        } else {
          console.log(`AI suggests displaying button: ${result.displayMoment}. Reasoning: ${result.reasoning}. We will show it after a delay.`);
          setTimeout(() => setApplyButtonVisible(true), 2000);
        }
      } catch (error) {
        console.error("Error optimizing button display:", error);
        setApplyButtonVisible(true);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const filteredJobs = useMemo(() => jobOpenings.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || job.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  }), [searchTerm, selectedDepartment]);

  const pageImage = PlaceHolderImages.find(p => p.id === 'careers-hero');

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="relative h-96">
          {pageImage && (
            <Image
              src={pageImage.imageUrl}
              alt={t('careers_title')}
              fill
              className="w-full h-full object-cover"
              priority
              data-ai-hint={pageImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 h-full flex items-center justify-center text-center text-white">
            <div className="section-max-width px-4">
              <h1 className="text-5xl md:text-7xl font-bold mb-4">{t('careers_title')}</h1>
              <p className="text-xl opacity-80 max-w-2xl mx-auto">{t('careers_subtitle')}</p>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <SectionTitle title={t('careers_culture_title')} subtitle={t('careers_culture_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: t('careers_value_excellence_title'), description: t('careers_value_excellence_desc') },
                { title: t('careers_value_innovation_title'), description: t('careers_value_innovation_desc') },
                { title: t('careers_value_responsibility_title'), description: t('careers_value_responsibility_desc') },
                { title: t('careers_value_diversity_title'), description: t('careers_value_diversity_desc') },
              ].map((value, i) => (
                <div key={i}>
                  <h3 className="text-xl mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title={t('careers_benefits_title')} subtitle={t('careers_benefits_subtitle')} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: t('careers_benefit_development_title'), items: [t('careers_benefit_development_item1'), t('careers_benefit_development_item2'), t('careers_benefit_development_item3')] },
                { title: t('careers_benefit_balance_title'), items: [t('careers_benefit_balance_item1'), t('careers_benefit_balance_item2'), t('careers_benefit_balance_item3')] },
                { title: t('careers_benefit_package_title'), items: [t('careers_benefit_package_item1'), t('careers_benefit_package_item2'), t('careers_benefit_package_item3')] },
              ].map((benefit, i) => (
                <div key={i} className="border border-border rounded-lg p-8">
                  <h3 className="text-xl mb-4">{benefit.title}</h3>
                  <ul className="space-y-3">
                    {benefit.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <SectionTitle title={t('careers_openings_title')} subtitle={t('careers_openings_subtitle')} />

            <div className="mb-8 space-y-4 md:space-y-0 md:flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                <Input
                  type="text"
                  placeholder={t('careers_search_placeholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder={t('careers_departments_placeholder')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('careers_departments_all')}</SelectItem>
                  {departments.map(dep => <SelectItem key={dep} value={dep}>{dep}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="border border-border rounded-lg p-6 hover:border-accent transition-colors group"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{job.title}</h3>
                      <div className="flex flex-col md:flex-row md:items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2"><Briefcase size={14} />{job.department}</div>
                        <div className="flex items-center gap-2"><MapPin size={14} />{job.location}</div>
                        <span className="text-xs font-sans tracking-widest uppercase bg-muted px-3 py-1 rounded w-fit">{job.type}</span>
                      </div>
                    </div>
                    {applyButtonVisible && (
                        <Button variant="outline" className="btn-luxury text-sm px-6 py-2 md:w-auto w-full">{t('careers_apply_button')}</Button>
                    )}
                  </div>
                </div>
              ))}

              {filteredJobs.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">{t('careers_no_positions')}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section-padding bg-muted">
          <div className="section-max-width">
            <SectionTitle title={t('careers_talent_title')} subtitle={t('careers_talent_subtitle')} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {[
                { title: t('careers_program_graduate_title'), description: t('careers_program_graduate_desc'), features: [t('careers_program_graduate_feature1'), t('careers_program_graduate_feature2'), t('careers_program_graduate_feature3')] },
                { title: t('careers_program_internship_title'), description: t('careers_program_internship_desc'), features: [t('careers_program_internship_feature1'), t('careers_program_internship_feature2'), t('careers_program_internship_feature3')] },
              ].map((program, i) => (
                <div key={i} className="border border-border rounded-lg p-8">
                  <h3 className="text-2xl mb-3">{program.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">{program.description}</p>
                  <ul className="space-y-2 mb-6">
                    {program.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3 text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="btn-luxury text-sm">{t('careers_learn_more_button')}</Button>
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

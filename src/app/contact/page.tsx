"use client";

import type React from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import SectionTitle from '@/components/section-title';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from '@/hooks/use-translation';

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data submitted:', formData);
    setSubmitted(true);
    toast({
      title: t('contact_toast_title'),
      description: t('contact_toast_desc'),
    })
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="section-max-width">
            <h1 className="mb-4">{t('contact_title')}</h1>
            <p className="text-xl opacity-80 max-w-2xl">
              {t('contact_subtitle')}
            </p>
          </div>
        </section>

        <section className="section-padding">
          <div className="section-max-width">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <SectionTitle title={t('contact_info_title')} centered={false} />
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                      <Mail className="text-accent-foreground" size={20} />
                    </div>
                    <div>
                      <h3 className="mb-1 text-lg">{t('contact_email_title')}</h3>
                      <a href="mailto:info@maisonco.com" className="text-muted-foreground hover:text-accent transition-colors">info@maisonco.com</a>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                      <Phone className="text-accent-foreground" size={20} />
                    </div>
                    <div>
                      <h3 className="mb-1 text-lg">{t('contact_phone_title')}</h3>
                      <p className="text-muted-foreground">+33 (0)1 44 13 22 88</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                      <MapPin className="text-accent-foreground" size={20} />
                    </div>
                    <div>
                      <h3 className="mb-1 text-lg">{t('contact_hq_title')}</h3>
                      <p className="text-muted-foreground">22, avenue Montaigne<br />75008 Paris, France</p>
                    </div>
                  </div>
                </div>

                <div className="mt-12 pt-12 border-t border-border">
                  <h3 className="text-xl mb-4">{t('contact_hours_title')}</h3>
                  <div className="space-y-2 text-muted-foreground">
                    <p className="flex justify-between"><span>{t('contact_hours_mf')}:</span> <strong>9:00 - 18:00</strong></p>
                    <p className="flex justify-between"><span>{t('contact_hours_sat')}:</span> <strong>10:00 - 16:00</strong></p>
                    <p className="flex justify-between"><span>{t('contact_hours_sun')}:</span> <strong>{t('contact_hours_closed')}</strong></p>
                  </div>
                </div>
              </div>

              <div className="bg-muted rounded-lg p-8">
                <h2 className="text-2xl mb-6">{t('contact_form_title')}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm text-muted-foreground mb-2">{t('contact_form_name_label')}</label>
                    <Input id="name" type="text" name="name" value={formData.name} onChange={handleChange} required placeholder={t('contact_form_name_placeholder')} />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-muted-foreground mb-2">{t('contact_form_email_label')}</label>
                    <Input id="email" type="email" name="email" value={formData.email} onChange={handleChange} required placeholder={t('contact_form_email_placeholder')} />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm text-muted-foreground mb-2">{t('contact_form_subject_label')}</label>
                    <Input id="subject" type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder={t('contact_form_subject_placeholder')} />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm text-muted-foreground mb-2">{t('contact_form_message_label')}</label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} placeholder={t('contact_form_message_placeholder')} />
                  </div>
                  <Button type="submit" className="w-full btn-gold" disabled={submitted}>
                    {submitted ? t('contact_form_button_submitted') : t('contact_form_button_submit')}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding bg-accent text-accent-foreground">
          <div className="section-max-width text-center">
            <h2 className="text-4xl mb-4">{t('contact_press_title')}</h2>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              {t('contact_press_desc')}
            </p>
            <Button className="px-8 py-3 font-sans text-sm tracking-widest uppercase border-2 border-accent-foreground text-accent-foreground bg-transparent hover:bg-accent-foreground hover:text-accent transition-all h-auto">
              {t('contact_press_button')}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

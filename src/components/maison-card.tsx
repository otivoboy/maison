"use client";

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

interface MaisonCardProps {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}

export default function MaisonCard({ id, name, category, description, image }: MaisonCardProps) {
  const { t } = useTranslation();
  return (
    <Link href={`/maisons/${id}`} className="group block h-full">
      <div className="flex flex-col h-full">
        <div className="relative h-80 overflow-hidden bg-muted mb-4 rounded-lg">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            data-ai-hint="fashion brand"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </div>

        <div className="flex flex-col flex-grow">
          <p className="text-xs font-sans tracking-widest uppercase text-accent mb-2">{category}</p>
          <h3 className="text-2xl mb-2 group-hover:text-accent transition-colors">{name}</h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-grow">{description}</p>

          <div className="flex items-center gap-2 text-sm font-sans tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-auto">
            <span>{t('maison_card_explore')}</span>
            <ArrowRight size={14} />
          </div>
        </div>
      </div>
    </Link>
  );
}

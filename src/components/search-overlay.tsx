"use client";

import type React from 'react';
import { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';

interface SearchOverlayProps {
  onClose: () => void;
}

export default function SearchOverlay({ onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      console.log('Searching for:', query);
      // Implement search logic, e.g., router.push(`/search?q=${query}`)
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm animate-in fade-in-0"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-heading"
    >
      <div className="w-full h-full flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <div className="w-full max-w-2xl px-4 animate-in slide-in-from-bottom-5">
          <div className="flex items-center justify-between mb-8">
            <h2 id="search-heading" className="text-4xl text-white">
              {t('search_title')}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
              aria-label="Close search"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('search_placeholder')}
              className="w-full bg-transparent border-b-2 border-white text-white text-xl placeholder:text-white/50 pb-4 focus:outline-none"
              autoFocus
              aria-label="Search input"
            />
            <button
              type="submit"
              className="absolute right-0 bottom-4 p-2 text-white hover:text-white/70 transition-colors"
              aria-label="Submit search"
            >
              <Search size={24} />
            </button>
          </form>

          <div className="mt-12 text-white/60 text-sm">
            <p>{t('search_popular')}: Dior, Fendi, Hennessy, Sustainability, Careers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

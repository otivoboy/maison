"use client";

import { CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

interface LanguageSelectorProps {
  onClose: () => void;
}

export default function LanguageSelector({ onClose }: LanguageSelectorProps) {
  const { language, setLanguage } = useLanguage();

  const languages = [
    { code: 'en', name: 'English', region: 'US' },
    { code: 'fr', name: 'Français', region: 'FR' },
    { code: 'de', name: 'Deutsch', region: 'DE' },
    { code: 'it', name: 'Italiano', region: 'IT' },
    { code: 'es', name: 'Español', region: 'ES' },
    { code: 'ja', name: '日本語', region: 'JP' },
  ];

  return (
    <div className="absolute top-full right-0 mt-4 bg-background border border-border rounded-lg shadow-lg z-50">
      <div className="min-w-max">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => {
              setLanguage(lang.code as any);
              onClose();
            }}
            className="w-full px-4 py-3 text-left text-sm hover:bg-muted transition-colors flex items-center justify-between group"
          >
            <div>
              <div className="font-medium text-foreground">{lang.name}</div>
              <div className="text-xs text-muted-foreground">{lang.region}</div>
            </div>
            {language === lang.code && <CheckCircle size={16} className="text-accent ml-4" />}
          </button>
        ))}
      </div>
    </div>
  );
}

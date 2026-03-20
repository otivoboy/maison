"use client";
import { useLanguage } from "@/contexts/language-context";
import en from "@/translations/en.json";
import fr from "@/translations/fr.json";
import de from "@/translations/de.json";
import es from "@/translations/es.json";
import it from "@/translations/it.json";
import ja from "@/translations/ja.json";

const translations: Record<string, any> = { en, fr, de, es, it, ja };

export function useTranslation() {
  const { language } = useLanguage();
  const t = (key: string): string => {
    return translations[language]?.[key] || key;
  };
  return { t };
}

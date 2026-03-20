"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { X, Linkedin, Instagram, Facebook } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from '@/hooks/use-translation';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const XIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83-8.209-9.864h7.58l5.248 6.986L18.901 1.153ZM17.61 20.644h2.039L6.486 3.24H4.298l13.312 17.404Z" />
    </svg>
)

export default function SideMenu({ isOpen, onClose }: SideMenuProps) {
  const pathname = usePathname();
  const { t } = useTranslation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const menuItems = [
    { label: t('nav_group').toUpperCase(), href: '/group' },
    { label: t('nav_commitments').toUpperCase(), href: '/commitments' },
    { label: t('nav_maisons').toUpperCase(), href: '/maisons' },
    { label: t('nav_careers').toUpperCase(), href: '/careers' },
    { label: t('nav_news').toUpperCase(), href: '/blog' },
    { label: t('nav_people').toUpperCase(), href: '/people' },
    { label: t('nav_contact').toUpperCase(), href: '/contact' },
  ];

  const lowerItems = [
    { label: t('side_menu_investors').toUpperCase(), href:'#' },
    { label: t('side_menu_press').toUpperCase(), href:'/blog' },
    { label: t('side_menu_partners').toUpperCase(), href:'#' },
    { label: t('side_menu_suppliers').toUpperCase(), href:'#' },
    { label: t('side_menu_candidates').toUpperCase(), href:'/careers' },
  ];

  const socialLinks = [
    { Icon: Linkedin, href: 'https://linkedin.com/company/OTIVO' },
    { Icon: Instagram, href: 'https://instagram.com/OTIVO' },
    { Icon: XIcon, href: 'https://x.com/OTIVO' },
    { Icon: Facebook, href: 'https://facebook.com/OTIVO' },
  ];

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`fixed top-0 right-0 w-full max-w-md h-screen bg-background border-l border-border z-50 overflow-y-auto transition-transform duration-500 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="side-menu-title"
      >
        <div className="flex items-center justify-between px-8 py-6 border-b border-border">
          <span id="side-menu-title" className="text-xs font-sans tracking-widest uppercase font-medium">
            {t('side_menu_title')}
          </span>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <X size={24} className="text-foreground" />
          </button>
        </div>

        <div className="p-8">
          <div className="mb-12">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block text-2xl py-5 border-b border-border transition-colors ${
                  isActive(item.href) ? 'text-foreground font-normal' : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={onClose}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="h-px bg-border my-8" />

          <div className="space-y-4">
            {lowerItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors uppercase tracking-wide font-sans font-medium w-full text-left"
                onClick={onClose}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-6 font-medium">{t('side_menu_follow')}</p>
            <div className="flex gap-4">
              {socialLinks.map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-border rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

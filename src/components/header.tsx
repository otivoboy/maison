"use client";

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, SearchIcon } from 'lucide-react';
import SearchOverlay from './search-overlay';
import LanguageSelector from './language-selector';
import MaisonsMenu from './maisons-menu';
import SideMenu from './side-menu';
import { useIsMobile } from '@/hooks/use-mobile';
import { useTranslation } from '@/hooks/use-translation';
import { useLanguage } from '@/contexts/language-context';
import AnimatedOtivoLogo from './animated-otivologo';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [showMaisonsMenu, setShowMaisonsMenu] = useState(false);
  const pathname = usePathname();
  const isMobile = useIsMobile();
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const { t } = useTranslation();
  const { language } = useLanguage();

  const navLinks = [
    { href: '/maisons', label: t('nav_maisons'), hasMegaMenu: true },
    { href: '/group', label: t('nav_group'), hasMegaMenu: false },
    { href: '/commitments', label: t('nav_commitments'), hasMegaMenu: false },
    { href: '/careers', label: t('nav_careers'), hasMegaMenu: false },
    { href: '/people', label: t('nav_people'), hasMegaMenu: false },
    { href: '/blog', label: t('nav_news'), hasMegaMenu: false },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="fixed w-full top-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="section-max-width">
          <div className="flex items-center justify-between h-20">
            <Link
              href="/"
              className="text-foreground hover:text-foreground/70 transition-colors"
            >
              <AnimatedOtivoLogo className="h-8 w-auto" />
            </Link>

            <nav className="hidden md:flex items-center gap-12">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative group h-20 flex items-center"
                  onMouseEnter={() => link.hasMegaMenu && setShowMaisonsMenu(true)}
                  onMouseLeave={() => link.hasMegaMenu && setShowMaisonsMenu(false)}
                >
                  <Link
                    href={link.href}
                    className={`text-xs font-sans tracking-widest uppercase transition-colors relative ${
                      isActive(link.href) ? 'text-foreground font-medium' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-2 left-0 w-full h-0.5 bg-foreground transition-all duration-300 ${
                        isActive(link.href) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </Link>

                  {link.hasMegaMenu && showMaisonsMenu && !isMobile && (
                    <MaisonsMenu onClose={() => setShowMaisonsMenu(false)} />
                  )}
                </div>
              ))}
            </nav>

            <div className="flex items-center gap-4 md:gap-6">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
                aria-label="Search"
              >
                <SearchIcon size={18} className="text-foreground" />
              </button>

              <div className="relative hidden md:block">
                <button
                  className="text-xs font-sans tracking-widest uppercase text-muted-foreground hover:text-foreground transition-colors w-8"
                  onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                >
                  {language}
                </button>
                {isLanguageOpen && <LanguageSelector onClose={() => setIsLanguageOpen(false)} />}
              </div>
              
              <button
                onClick={() => setIsSideMenuOpen(!isSideMenuOpen)}
                className="hidden md:block p-2 hover:bg-muted rounded-lg transition-colors"
                aria-label="Toggle side menu"
              >
                <Menu size={18} className="text-foreground" />
              </button>

              <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
                {isMenuOpen ? <X size={24} className="text-foreground" /> : <Menu size={24} className="text-foreground" />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <nav className="md:hidden pb-4 space-y-2 border-t border-border">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={`block px-4 py-2 text-sm font-sans tracking-wide uppercase transition-colors rounded ${
                      isActive(link.href)
                        ? 'text-foreground font-medium bg-muted'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.hasMegaMenu && (
                    <div className="px-8 py-2 bg-muted/50 border-l-2 border-border">
                      <div className="space-y-2 text-xs flex flex-col items-start">
                        <Link href="/maisons?category=fashion" className="text-muted-foreground hover:text-foreground" onClick={() => setIsMenuOpen(false)}>Fashion & Leather</Link>
                        <Link href="/maisons?category=spirits" className="text-muted-foreground hover:text-foreground" onClick={() => setIsMenuOpen(false)}>Wines & Spirits</Link>
                        <Link href="/maisons?category=watches" className="text-muted-foreground hover:text-foreground" onClick={() => setIsMenuOpen(false)}>Watches & Jewelry</Link>
                        <Link href="/maisons?category=perfumes" className="text-muted-foreground hover:text-foreground" onClick={() => setIsMenuOpen(false)}>Perfumes & Cosmetics</Link>
                        <Link href="/maisons?category=retail" className="text-muted-foreground hover:text-foreground" onClick={() => setIsMenuOpen(false)}>Selective Retailing</Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>
          )}
        </div>
      </header>

      {isSearchOpen && <SearchOverlay onClose={() => setIsSearchOpen(false)} />}
      <SideMenu isOpen={isSideMenuOpen} onClose={() => setIsSideMenuOpen(false)} />
    </>
  );
}

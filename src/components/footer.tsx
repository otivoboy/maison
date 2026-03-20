"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MoveUpRight,
} from 'lucide-react';
import AnimatedOtivoLogo from './animated-otivologo';
import { useState } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import LoginSignupForm from './login-signup-form';

// SVG for Pinterest since it's not in lucide-react
const PinterestIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.04 2C7.64 2 4 5.58 4 10.02c0 3.2 1.87 5.96 4.55 7.17-.06-.61-.11-1.55.02-2.22.12-.6.78-4.02.78-4.02s-.2-.39-.2-.96c0-.9.52-1.57 1.17-1.57.55 0 .82.41.82.9 0 .55-.35 1.36-.53 2.12-.15.63.32 1.14.94 1.14 1.13 0 2-1.19 2-2.9 0-1.52-1.09-2.58-2.65-2.58-1.81 0-2.87 1.36-2.87 2.76 0 .55.21 1.14.47 1.46.05.06.05.12.04.18-.05.2-.16.63-.18.72-.03.14-.1.17-.24.1-.9-.42-1.46-1.74-1.46-2.81 0-2.28 1.66-4.38 4.79-4.38 2.52 0 4.48 1.79 4.48 4.19 0 2.5-1.58 4.51-3.77 4.51-.74 0-1.44-.39-1.68-.85l-.46 1.74c-.17.63-.63 1.43-.94 1.92.71.22 1.46.34 2.24.34 4.4 0 8.04-3.58 8.04-8.02C20.08 5.58 16.44 2 12.04 2z"/>
  </svg>
);

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83-8.209-9.864h7.58l5.248 6.986L18.901 1.153ZM17.61 20.644h2.039L6.486 3.24H4.298l13.312 17.404Z" />
  </svg>
)

export default function Footer() {
  const pathname = usePathname();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const getPageTitle = (path: string) => {
    const pageMap: Record<string, string> = {
      '/': 'Home',
      '/group': 'The Group',
      '/commitments': 'Commitments',
      '/careers': 'Careers',
      '/people': 'People Gallery',
      '/blog': 'Blog',
      '/contact': 'Contact',
      '/maisons': 'Maisons',
    };

    if (pageMap[path]) {
      return pageMap[path];
    }
    if (path.startsWith('/blog/')) return 'Article';
    if (path.startsWith('/maisons/')) return 'Maison';
    
    // Fallback for any other page
    const formattedPath = path.split('/')[1];
    if (!formattedPath) return 'Home';
    return formattedPath.charAt(0).toUpperCase() + formattedPath.slice(1);
  };
  
  const currentPageTitle = getPageTitle(pathname);

  const socialIcons = [
    { Icon: Facebook, href: 'https://facebook.com/OTIVO', label: 'Facebook' },
    { Icon: Instagram, href: 'https://instagram.com/OTIVO', label: 'Instagram' },
    { Icon: Youtube, href: 'https://youtube.com/OTIVO', label: 'YouTube' },
    { Icon: PinterestIcon, href: 'https://pinterest.com/OTIVO', label: 'Pinterest' },
    { Icon: Linkedin, href: 'https://linkedin.com/company/OTIVO', label: 'LinkedIn' },
    { Icon: XIcon, href: 'https://x.com/OTIVO', label: 'X (Twitter)' },
  ];
  
  const legalLinks = [
    { title: "Legal terms", href: "#" },
    { title: "Personal data", href: "#" },
    { title: "Sitemap", href: "#" },
    { title: "Contact", href: "#" },
    { title: "Credits", href: "#" },
    { title: "Cookies Settings", href: "#" },
  ];

  return (
    <>
      <footer className="bg-[#000a18] text-white pt-8 pb-4 px-4 sm:px-12 text-sm">
        {/* Top Navigation */}
        <div className="text-xs pb-5 mb-5 border-b border-white/10">
          <Link href="/" className="text-white/80 hover:underline">
            Home
          </Link>
          {currentPageTitle !== 'Home' && (
            <>
              <span className="mx-2 text-white/50">&gt;</span>
              <span className="text-white/80">{currentPageTitle}</span>
            </>
          )}
        </div>

        {/* Newsletter and Social */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-8 mb-8 border-b border-white/10 gap-8">
          <div className="newsletter">
            <h4 className="uppercase text-xs tracking-wider mb-2.5 text-white/70">
              Newsletters
            </h4>
            <button
              onClick={() => setIsLoginOpen(true)}
              className="inline-flex items-center gap-2 text-white no-underline border border-white px-3 py-1.5 text-xs uppercase tracking-wide transition-colors hover:bg-white/10"
            >
              Sign up
              <MoveUpRight size={12} />
            </button>
          </div>
          <div className="follow-us">
            <h4 className="uppercase text-xs tracking-wider mb-2.5 text-white/70">
              Follow us
            </h4>
            <div className="flex items-center gap-4">
              {socialIcons.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white/80 hover:text-white transition-opacity"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10">
          <div className="footer-column">
            <h3 className="uppercase text-sm tracking-wider font-bold mb-4">
              Candidates
            </h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="text-white/80 hover:text-white hover:underline">Work at OTIVO</a></li>
              <li><a href="/careers" className="text-white/80 hover:text-white hover:underline">Job openings</a></li>
              <li><a href="/people" className="text-white/80 hover:text-white hover:underline">People Gallery</a></li>
              <li><a href="#" className="text-white/80 hover:text-white hover:underline">Métiers d'Excellence</a></li>
              <li><a href="#" className="text-white/80 hover:text-white hover:underline">Inside OTIVO</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="uppercase text-sm tracking-wider font-bold mb-4">
              Investors
            </h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="text-white/80 hover:text-white hover:underline">Financial publications</a></li>
              <li><a href="#" className="text-white/80 hover:text-white hover:underline">Share price</a></li>
              <li><a href="#" className="text-white/80 hover:text-white hover:underline">Annual General Meeting</a></li>
              <li><a href="#" className="text-white/80 hover:text-white hover:underline">Regulated information</a></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3 className="uppercase text-sm tracking-wider font-bold mb-4">
              Maisons
            </h3>
            <ul className="space-y-2 text-xs">
              <li><a href="/maisons?category=fashion" className="text-white/80 hover:text-white hover:underline">Fashion & Leather</a></li>
              <li><a href="/maisons?category=spirits" className="text-white/80 hover:text-white hover:underline">Wines & Spirits</a></li>
              <li><a href="/maisons?category=watches" className="text-white/80 hover:text-white hover:underline">Watches & Jewelry</a></li>
              <li><a href="/maisons?category=perfumes" className="text-white/80 hover:text-white hover:underline">Perfumes & Cosmetics</a></li>
              <li><a href="/maisons?category=retail" className="text-white/80 hover:text-white hover:underline">Selective Retailing</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3 className="uppercase text-sm tracking-wider font-bold mb-4">
              The Group
            </h3>
            <ul className="space-y-2 text-xs">
              <li><a href="/group" className="text-white/80 hover:text-white hover:underline">About OTIVO</a></li>
              <li><a href="/commitments" className="text-white/80 hover:text-white hover:underline">Our commitments</a></li>
              <li><a href="/maisons" className="text-white/80 hover:text-white hover:underline">Our Maisons</a></li>
              <li><a href="/blog" className="text-white/80 hover:text-white hover:underline">News & Media</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Legal Section */}
        <div className="flex flex-col-reverse sm:flex-row justify-between items-center pt-6 mt-6 border-t border-white/10 gap-6">
          <div className="flex items-center gap-4 text-xs text-white/50">
            <span>&copy; {new Date().getFullYear()} OTIVO</span>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {legalLinks.map(link => (
                  <a key={link.title} href={link.href} className="hover:text-white hover:underline">
                      {link.title}
                  </a>
              ))}
            </div>
          </div>
          <AnimatedOtivoLogo className="h-10 w-auto text-white" />
        </div>
      </footer>
      <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
        <DialogContent className="bg-transparent border-none shadow-none max-w-sm p-0">
          <LoginSignupForm />
        </DialogContent>
      </Dialog>
    </>
  );
}

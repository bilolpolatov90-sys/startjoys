import React, { useState } from 'react';
import { Phone, Menu, X, Globe, Sparkles, LayoutDashboard, ShieldCheck, Compass, Presentation } from 'lucide-react';
import { Language, PageId } from '../types';
import { translations } from '../translations';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  onOpenPresentation?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  setCurrentPage,
  lang,
  setLang,
  onOpenPresentation,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang];

  const navItems: { id: PageId; label: string; icon?: any }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'projects', label: t.nav.projects },
    { id: 'about', label: t.nav.about },
    { id: 'order', label: t.nav.order },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md">
      {/* 1. TOP ANNOUNCEMENT / LOGO STRIP (Sunny Yellow Banner Motif - image_4.png style) */}
      <div className="w-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 border-b border-amber-300/80 px-4 py-2 text-slate-900">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-medium">
          {/* Left: Brand Trust & Safety Badge */}
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 font-bold text-red-900 bg-amber-200/90 px-2.5 py-0.5 rounded-full shadow-2xs border border-amber-300">
              <ShieldCheck className="w-3.5 h-3.5 text-red-700" />
              <span>EN 1176 & GOST R 52169</span>
            </span>
            <span className="hidden md:inline text-amber-950/80 font-medium">
              {t.brand.tagline} • {t.brand.established}
            </span>
          </div>

          {/* Right: Hotline Phone & Presentation Showcase */}
          <div className="flex items-center gap-3">
            {onOpenPresentation && (
              <button
                type="button"
                id="header-presentation-btn"
                onClick={onOpenPresentation}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
                title="Dizayn taqvimi va barcha ekranlar ko'rinishi"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.nav.presentationMode}</span>
              </button>
            )}

            <a
              href="tel:+998712004575"
              id="header-phone-link"
              className="flex items-center gap-1.5 font-bold text-red-900 hover:text-red-950 transition-colors bg-white/70 hover:bg-white px-2.5 py-1 rounded-lg shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 text-red-600 animate-bounce" />
              <span>+998 (71) 200-45-75</span>
            </a>

            {/* Language Switcher Button (🇺🇿 UZ / 🇷🇺 RU) */}
            <div className="flex items-center bg-white/90 rounded-lg p-0.5 shadow-2xs border border-amber-300">
              <button
                type="button"
                id="lang-uz-btn"
                onClick={() => setLang('uz')}
                className={`px-2 py-0.5 rounded-md text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  lang === 'uz'
                    ? 'bg-amber-400 text-red-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>🇺🇿</span>
                <span>UZ</span>
              </button>
              <button
                type="button"
                id="lang-ru-btn"
                onClick={() => setLang('ru')}
                className={`px-2 py-0.5 rounded-md text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                  lang === 'ru'
                    ? 'bg-amber-400 text-red-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>🇷🇺</span>
                <span>RU</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION BAR WITH LOGO */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo with the Iconic Sunny Yellow & Deep Red Motif */}
          <button
            type="button"
            id="brand-logo-btn"
            onClick={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 text-left group cursor-pointer"
          >
            {/* Logo Graphic Badge */}
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 shadow-md border-2 border-amber-300 group-hover:scale-105 transition-transform">
              <span className="font-heading font-black text-2xl text-red-600 tracking-tighter">SJ</span>
              {/* Playful star sparkle */}
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-600 text-amber-300 rounded-full flex items-center justify-center text-[10px] font-bold shadow-xs">
                ★
              </span>
            </div>

            {/* Brand Text */}
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-black text-2xl sm:text-3xl text-red-600 tracking-tight leading-none drop-shadow-2xs">
                  START <span className="text-amber-500">JOYS</span>
                </span>
              </div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                {lang === 'uz' ? "Bolalar Maydonchalari" : "Детские Площадки"}
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  id={`nav-link-${item.id}`}
                  onClick={() => {
                    setCurrentPage(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer relative ${
                    isActive
                      ? 'text-red-600 bg-amber-100/80 shadow-2xs'
                      : 'text-slate-700 hover:text-red-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-red-600 rounded-full" />
                  )}
                </button>
              );
            })}

            {/* Admin Panel Quick Access */}
            <button
              type="button"
              id="nav-admin-btn"
              onClick={() => {
                setCurrentPage('admin');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`ml-2 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                currentPage === 'admin'
                  ? 'bg-slate-900 text-amber-400 border-slate-900 shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-amber-500" />
              <span>{t.nav.admin}</span>
            </button>
          </nav>

          {/* Right Action Button (Order / Customizer CTA) */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              type="button"
              id="header-cta-btn"
              onClick={() => {
                setCurrentPage('order');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer border border-red-500"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{t.nav.cta}</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 3. MOBILE MENU DROPDOWN */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-xl animate-in slide-in-from-top-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              id={`mobile-nav-${item.id}`}
              onClick={() => {
                setCurrentPage(item.id);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-all flex items-center justify-between ${
                currentPage === item.id
                  ? 'bg-amber-100 text-red-600'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>{item.label}</span>
              {currentPage === item.id && <span className="w-2 h-2 rounded-full bg-red-600" />}
            </button>
          ))}

          <div className="pt-2 border-t border-slate-100 space-y-2">
            <button
              type="button"
              id="mobile-admin-btn"
              onClick={() => {
                setCurrentPage('admin');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full text-left px-4 py-3 rounded-xl text-base font-bold bg-slate-900 text-amber-300 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <LayoutDashboard className="w-4 h-4 text-amber-400" />
                <span>{t.nav.admin}</span>
              </div>
              <span className="text-xs text-slate-400">Mockup</span>
            </button>

            <button
              type="button"
              id="mobile-cta-btn"
              onClick={() => {
                setCurrentPage('order');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full py-3 rounded-xl bg-red-600 text-white font-bold text-base flex items-center justify-center gap-2 shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>{t.nav.cta}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

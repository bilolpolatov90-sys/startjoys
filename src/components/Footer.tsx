import React from 'react';
import { 
  ShieldCheck, Phone, Mail, MapPin, Sparkles, 
  ArrowUp, Lock, Heart, Award 
} from 'lucide-react';
import { Language, PageId } from '../types';
import { translations } from '../translations';

interface FooterProps {
  lang: Language;
  setCurrentPage: (page: PageId) => void;
  onOpenPresentation: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  setCurrentPage,
  onOpenPresentation,
}) => {
  const t = translations[lang];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t-4 border-amber-400 relative overflow-hidden">
      
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Mission (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-400 text-red-950 flex items-center justify-center font-heading font-black text-2xl shadow-md">
                SJ
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-black text-2xl tracking-tight text-white leading-none">
                  START <span className="text-amber-400">JOYS</span>
                </span>
                <span className="text-[10px] font-bold text-red-400 tracking-wider uppercase mt-0.5">
                  {lang === 'uz' ? "Bolalar Maydonchalari Zavodi" : "Завод Детских Площадок"}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              {lang === 'uz'
                ? "O'zbekistonda bolalar maydonchalari, spiral slaydlar va zamonaviy o'yin majmualarini loyihalash hamda o'rnatish bo'yicha yetakchi kompaniya."
                : "Ведущий производитель и установщик безопасных игровых площадок, спиральных горок и батутных комплексов в Узбекистане."}
            </p>

            {/* Quality Standard Badges */}
            <div className="flex items-center gap-2 pt-2">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-bold text-amber-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>EN 1176 Standard</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-bold text-slate-300">
                <Award className="w-3.5 h-3.5 text-amber-400" />
                <span>ISO 9001</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-black text-sm text-white uppercase tracking-wider">
              {lang === 'uz' ? "Sahifalar" : "Разделы Сайта"}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li>
                <button
                  type="button"
                  onClick={() => { setCurrentPage('home'); scrollToTop(); }}
                  className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => { setCurrentPage('projects'); scrollToTop(); }}
                  className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  {t.nav.projects}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => { setCurrentPage('order'); scrollToTop(); }}
                  className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  {t.nav.order} (3D Palitra)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => { setCurrentPage('about'); scrollToTop(); }}
                  className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => { setCurrentPage('contact'); scrollToTop(); }}
                  className="text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Popular Solutions (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading font-black text-sm text-white uppercase tracking-wider">
              {lang === 'uz' ? "Kategoriyalar" : "Категории"}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>{t.latestProjects.outdoor}</li>
              <li>{t.latestProjects.trampoline}</li>
              <li>{t.latestProjects.indoor}</li>
              <li>{t.latestProjects.school}</li>
              <li>EPDM Pol Qoplamalari</li>
            </ul>
          </div>

          {/* Col 4: Contact & Office (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading font-black text-sm text-white uppercase tracking-wider">
              {t.nav.contact}
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-amber-400 font-bold">
                <Phone className="w-4 h-4 shrink-0 text-red-500" />
                <a href="tel:+998712004575" className="hover:underline">+998 (71) 200-45-75</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-amber-400" />
                <a href="mailto:info@startjoys.uz" className="hover:text-white">info@startjoys.uz</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 text-red-500 mt-0.5" />
                <span>{t.contact.address}</span>
              </div>
            </div>

            {/* Presentation & Admin links */}
            <div className="pt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                id="footer-presentation-canvas-btn"
                onClick={onOpenPresentation}
                className="px-2.5 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 text-[11px] font-bold border border-amber-400/30 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>UI/UX Canvas</span>
              </button>

              <button
                type="button"
                id="footer-admin-btn"
                onClick={() => { setCurrentPage('admin'); scrollToTop(); }}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-white text-[11px] font-bold border border-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Lock className="w-3 h-3 text-red-400" />
                <span>Admin Panel</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Start Joys LLC. Barcha huquqlar himoyalangan. Toshkent, O'zbekiston.</p>
          <div className="flex items-center gap-4">
            <span>Xavfsiz bolalik kafolati</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 transition-colors cursor-pointer"
              title="Yuqoriga"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

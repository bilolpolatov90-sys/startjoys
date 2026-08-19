import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, HeartHandshake, Play, CheckCircle2 } from 'lucide-react';
import { Language, PageId } from '../types';
import { translations } from '../translations';
import { PlaygroundCanvasRender } from './PlaygroundCanvasRender';

interface HeroProps {
  setCurrentPage: (page: PageId) => void;
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ setCurrentPage, lang }) => {
  const t = translations[lang];

  // Quick live interactive color state for hero preview
  const [heroColors, setHeroColors] = useState({
    tower: '#FFC700',
    slide: '#DC2626',
    roof: '#0284C7',
    frame: '#FFC700',
    pads: '#16A34A',
  });

  const heroPalettes = [
    { name: 'Start Joys', colors: { tower: '#FFC700', slide: '#DC2626', roof: '#0284C7', frame: '#FFC700', pads: '#16A34A' } },
    { name: 'Ocean Cyan', colors: { tower: '#0284C7', slide: '#FFC700', roof: '#10B981', frame: '#0284C7', pads: '#38BDF8' } },
    { name: 'Berry Pop', colors: { tower: '#8B5CF6', slide: '#EC4899', roof: '#F97316', frame: '#8B5CF6', pads: '#FBBF24' } },
  ];

  return (
    <section id="hero-section" className="relative overflow-hidden bg-gradient-to-b from-amber-100/50 via-white to-amber-50/30 pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-amber-200/60">
      {/* Background Decorative Shapes (Playground motifs) */}
      <div className="absolute top-10 left-6 w-32 h-32 rounded-full bg-amber-300/20 blur-2xl -z-10 pointer-events-none" />
      <div className="absolute top-40 right-10 w-48 h-48 rounded-full bg-red-400/10 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-64 h-64 rounded-full bg-sky-300/15 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Inspiring Headline & Action (7 cols on lg) */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-300/80 border border-amber-400/80 text-red-950 text-xs sm:text-sm font-bold shadow-xs">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              <span>{t.hero.badge}</span>
            </div>

            {/* Inspiring Uzbek Headline (Prompt Requirement) */}
            <h1 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl lg:text-[2.9rem] leading-[1.18] text-slate-900 tracking-tight">
              {t.hero.titleStart}
              <span className="relative inline-block text-red-600 px-2 py-0.5 my-1 rounded-xl bg-amber-300/90 shadow-xs rotate-[-1deg]">
                {t.hero.brandHighlight}
              </span>
              {t.hero.titleRest}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl font-normal">
              {t.hero.subtitle}
            </p>

            {/* Key Value Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm font-bold text-slate-800">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{lang === 'uz' ? "Sariq qafasli xavfsiz minoralar" : "Безопасные башни в сетчатом каркасе"}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{lang === 'uz' ? "Yopiq spiral slaydlar va trubalar" : "Закрытые спиральные трубы-горки"}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{lang === 'uz' ? "Trampolin va yumshoq o'yin arenalari" : "Батутные и мягкие игровые арены"}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{lang === 'uz' ? "Har qanday hududga 3D individual dizayn" : "Индивидуальный 3D проект под заказ"}</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                id="hero-view-projects-btn"
                onClick={() => {
                  setCurrentPage('projects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer border border-red-500"
              >
                <span>{t.hero.viewProjectsBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                id="hero-customizer-btn"
                onClick={() => {
                  setCurrentPage('order');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-500 active:scale-95 text-red-950 font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer border border-amber-300"
              >
                <Sparkles className="w-4 h-4 text-red-700" />
                <span>{t.hero.customizerBtn}</span>
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-4 border-t border-amber-200/80 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>EN 1176 & GOST R</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-600" />
                <span>3 Yil Rasmiy Kafolat</span>
              </span>
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-red-600" />
                <span>Bepul O'rnatish & Montaj</span>
              </span>
            </div>

          </div>

          {/* Right Column: Interactive Real-Time Visualizer Preview (5 cols on lg) */}
          <div className="lg:col-span-6 xl:col-span-5 relative">
            
            {/* Live Interactive Canvas Card */}
            <div className="relative bg-white p-3 sm:p-4 rounded-3xl shadow-2xl border-4 border-amber-300">
              <div className="flex items-center justify-between mb-2.5 px-2">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                  <span className="text-xs font-black text-slate-800 ml-1">
                    START JOYS 3D RENDER
                  </span>
                </div>

                {/* Mini Palette Switcher directly on Hero card */}
                <div className="flex items-center gap-1">
                  {heroPalettes.map((p, idx) => (
                    <button
                      key={idx}
                      type="button"
                      id={`hero-palette-${idx}`}
                      onClick={() => setHeroColors(p.colors)}
                      className="px-2 py-0.5 text-[11px] font-bold rounded-md bg-slate-100 hover:bg-amber-100 text-slate-700 transition-colors border border-slate-200"
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Render Component */}
              <PlaygroundCanvasRender
                colors={heroColors}
                structureType="outdoor"
                lang={lang}
              />

              {/* Bottom Quick Callout */}
              <div className="mt-3 bg-amber-50 p-3 rounded-xl border border-amber-200 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-red-900">
                    {lang === 'uz' ? "O'zbekistonda №1 Maydonchalar Zavodi" : "Завод Детских Площадок №1 в Узбекистане"}
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {lang === 'uz' ? "Toshkent City va Magic City loyihalari muallifi" : "Создатель площадок в Tashkent City и Magic City"}
                  </p>
                </div>

                <button
                  type="button"
                  id="hero-try-customizer-link"
                  onClick={() => {
                    setCurrentPage('order');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs"
                >
                  {lang === 'uz' ? "Rangni Sozlash →" : "Настроить →"}
                </button>
              </div>
            </div>

            {/* Decorative Floating Metric Stamp */}
            <div className="absolute -bottom-5 -left-4 bg-white px-4 py-2.5 rounded-2xl shadow-xl border-2 border-amber-400 hidden sm:flex items-center gap-3 z-20">
              <div className="w-10 h-10 rounded-xl bg-amber-400 flex items-center justify-center font-heading font-black text-red-700 text-lg">
                150+
              </div>
              <div>
                <p className="text-xs font-black text-slate-900 leading-tight">
                  {lang === 'uz' ? "Topshirilgan Obyekt" : "Сданных Объектов"}
                </p>
                <p className="text-[10px] font-semibold text-emerald-600">
                  {lang === 'uz' ? "100% Xavfsiz & Kafolatli" : "100% Безопасно"}
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* 4 Hero Stats Cards Grid */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-md border-2 border-amber-200 text-center hover:border-amber-400 transition-colors">
            <span className="font-heading font-black text-2xl sm:text-3xl text-red-600">
              {t.hero.stats.projects}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
              {t.hero.stats.projectsLabel}
            </p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-md border-2 border-amber-200 text-center hover:border-amber-400 transition-colors">
            <span className="font-heading font-black text-2xl sm:text-3xl text-amber-500">
              {t.hero.stats.warranty}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
              {t.hero.stats.warrantyLabel}
            </p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-md border-2 border-amber-200 text-center hover:border-amber-400 transition-colors">
            <span className="font-heading font-black text-2xl sm:text-3xl text-emerald-600">
              {t.hero.stats.safety}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
              {t.hero.stats.safetyLabel}
            </p>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-md border-2 border-amber-200 text-center hover:border-amber-400 transition-colors">
            <span className="font-heading font-black text-2xl sm:text-3xl text-sky-600">
              {t.hero.stats.regions}
            </span>
            <p className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
              {t.hero.stats.regionsLabel}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

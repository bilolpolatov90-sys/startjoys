import React, { useState } from 'react';
import { Sparkles, Layers, ShieldCheck, Award, Maximize2, Users, Compass, Star, Palette, ArrowRight } from 'lucide-react';
import { Language, PageId } from '../types';
import { translations } from '../translations';
import { PlaygroundCanvasRender } from './PlaygroundCanvasRender';

interface TashkentCityCaseStudyProps {
  setCurrentPage: (page: PageId) => void;
  lang: Language;
}

export const TashkentCityCaseStudy: React.FC<TashkentCityCaseStudyProps> = ({
  setCurrentPage,
  lang,
}) => {
  const t = translations[lang];
  const [activeAngle, setActiveAngle] = useState<'front' | 'top' | 'slide' | 'interior'>('front');

  // Interactive live color modifier for the case study
  const [caseStudyColors, setCaseStudyColors] = useState({
    tower: '#FFC700',
    slide: '#DC2626',
    roof: '#0284C7',
    frame: '#FFC700',
    pads: '#16A34A',
  });

  const angleImages = {
    front: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80",
    top: "https://images.unsplash.com/photo-1575783970733-1aaedde1db74?auto=format&fit=crop&w=1200&q=80",
    slide: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=1200&q=80",
    interior: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=80",
  };

  return (
    <section id="case-study-section" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      {/* Background Subtle Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-50/60 -z-10 rounded-l-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-4 h-4 text-red-600" />
            <span>{t.caseStudy.badge}</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-slate-900 tracking-tight">
            {t.caseStudy.title}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            {t.caseStudy.subtitle}
          </p>
        </div>

        {/* Main Case Study Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Multi-angle Render & Vector Preview (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Multi-angle selector tabs */}
            <div className="flex items-center justify-between flex-wrap gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
              <span className="text-xs font-bold text-slate-600 px-2 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-amber-500" />
                {lang === 'uz' ? "Burchak tanlash:" : "Ракурс:"}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  id="angle-front-btn"
                  onClick={() => setActiveAngle('front')}
                  className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
                    activeAngle === 'front'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {t.caseStudy.angles.front}
                </button>
                <button
                  type="button"
                  id="angle-top-btn"
                  onClick={() => setActiveAngle('top')}
                  className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
                    activeAngle === 'top'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {t.caseStudy.angles.top}
                </button>
                <button
                  type="button"
                  id="angle-slide-btn"
                  onClick={() => setActiveAngle('slide')}
                  className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
                    activeAngle === 'slide'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {t.caseStudy.angles.slide}
                </button>
                <button
                  type="button"
                  id="angle-interior-btn"
                  onClick={() => setActiveAngle('interior')}
                  className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
                    activeAngle === 'interior'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {t.caseStudy.angles.interior}
                </button>
              </div>
            </div>

            {/* Visualizer Display Card */}
            <div className="relative rounded-3xl overflow-hidden border-4 border-amber-300 shadow-2xl bg-white">
              <PlaygroundCanvasRender
                colors={caseStudyColors}
                structureType="outdoor"
                lang={lang}
              />

              {/* Crucial Banner Tag (Prompt requirement): "Dizayn va ranglar palitrasini sozlash mumkin" */}
              <div className="absolute top-4 right-4 z-20 bg-amber-400 text-red-950 font-black text-xs sm:text-sm px-4 py-2 rounded-2xl shadow-lg border-2 border-amber-300 flex items-center gap-2">
                <Palette className="w-4 h-4 text-red-700 animate-spin" style={{ animationDuration: '10s' }} />
                <span>{t.caseStudy.colorOption}</span>
              </div>
            </div>

            {/* Photo angle strip */}
            <div className="grid grid-cols-4 gap-2.5">
              {(['front', 'top', 'slide', 'interior'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  id={`thumb-angle-${key}`}
                  onClick={() => setActiveAngle(key)}
                  className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all relative group cursor-pointer ${
                    activeAngle === key ? 'border-red-600 ring-2 ring-red-400' : 'border-slate-200 opacity-80 hover:opacity-100'
                  }`}
                >
                  <img
                    src={angleImages[key]}
                    alt={key}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-end p-1.5">
                    <span className="text-[10px] text-white font-bold truncate">
                      {t.caseStudy.angles[key]}
                    </span>
                  </div>
                </button>
              ))}
            </div>

          </div>

          {/* Right Column: Case Study Story, Key Specs & Feedback (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-amber-50/80 p-6 sm:p-7 rounded-3xl border-2 border-amber-200 space-y-4">
              <h3 className="font-heading font-black text-2xl text-slate-900">
                {lang === 'uz' ? "Loyiha arxitekturasi va yechimlari" : "Архитектурные решения проекта"}
              </h3>
              
              <p className="text-slate-700 text-sm leading-relaxed">
                {t.caseStudy.description}
              </p>

              {/* 4 Key Specs Blocks */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-2xs">
                  <span className="text-xs text-slate-500 font-bold block">{t.caseStudy.keySpecs.spec1Title}</span>
                  <span className="font-heading font-black text-xl text-red-600">{t.caseStudy.keySpecs.spec1Val}</span>
                </div>
                <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-2xs">
                  <span className="text-xs text-slate-500 font-bold block">{t.caseStudy.keySpecs.spec2Title}</span>
                  <span className="font-heading font-black text-xl text-amber-600">{t.caseStudy.keySpecs.spec2Val}</span>
                </div>
                <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-2xs">
                  <span className="text-xs text-slate-500 font-bold block">{t.caseStudy.keySpecs.spec3Title}</span>
                  <span className="font-heading font-black text-xl text-emerald-600">{t.caseStudy.keySpecs.spec3Val}</span>
                </div>
                <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-2xs">
                  <span className="text-xs text-slate-500 font-bold block">{t.caseStudy.keySpecs.spec4Title}</span>
                  <span className="font-heading font-black text-xl text-sky-600">{t.caseStudy.keySpecs.spec4Val}</span>
                </div>
              </div>

              {/* Client Review Card */}
              <div className="p-4 rounded-2xl bg-white border border-amber-200 shadow-sm space-y-2">
                <div className="flex items-center gap-1 text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic font-medium leading-snug">
                  {t.caseStudy.feedback}
                </p>
                <p className="text-xs font-bold text-red-700">
                  — {t.caseStudy.feedbackAuthor}
                </p>
              </div>

              {/* CTA Button */}
              <button
                type="button"
                id="case-study-order-btn"
                onClick={() => {
                  setCurrentPage('order');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 active:scale-95 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer border border-red-500"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{lang === 'uz' ? "Shunday loyihaga buyurtma berish" : "Заказать аналогичный проект"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

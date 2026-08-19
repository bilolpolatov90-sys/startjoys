import React, { useState } from 'react';
import { 
  X, Sparkles, Smartphone, Monitor, Layout, 
  Palette, ShieldCheck, Eye, Layers, ExternalLink, Check 
} from 'lucide-react';
import { Language, PageId } from '../types';
import { translations } from '../translations';
import { PlaygroundCanvasRender } from './PlaygroundCanvasRender';

interface PresentationCanvasModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onNavigateToScreen: (screen: PageId) => void;
}

export const PresentationCanvasModal: React.FC<PresentationCanvasModalProps> = ({
  isOpen,
  onClose,
  lang,
  onNavigateToScreen,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  const [activeBoardTab, setActiveBoardTab] = useState<'all' | 'desktop' | 'mobile' | 'admin' | 'palette'>('all');

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/95 backdrop-blur-xl text-slate-100 p-4 sm:p-8 animate-in fade-in">
      
      {/* Presentation Top Control Bar */}
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-400 text-red-950 flex items-center justify-center font-heading font-black text-xl shadow-lg">
            SJ
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-heading font-black text-xl sm:text-2xl text-white">
                {t.presentation.title}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-black uppercase">
                UI/UX Showcase
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {t.presentation.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Quick Screen Filters */}
          <div className="hidden md:flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveBoardTab('all')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeBoardTab === 'all' ? 'bg-amber-400 text-red-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Barcha Ekranlar
            </button>
            <button
              type="button"
              onClick={() => setActiveBoardTab('desktop')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeBoardTab === 'desktop' ? 'bg-amber-400 text-red-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Desktop Web
            </button>
            <button
              type="button"
              onClick={() => setActiveBoardTab('mobile')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeBoardTab === 'mobile' ? 'bg-amber-400 text-red-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Mobil Versiya
            </button>
            <button
              type="button"
              onClick={() => setActiveBoardTab('admin')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeBoardTab === 'admin' ? 'bg-amber-400 text-red-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              Admin Panel
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-bold"
          >
            <X className="w-5 h-5" />
            <span className="hidden sm:inline">{t.presentation.close}</span>
          </button>
        </div>
      </div>

      {/* Presentation Canvas Artboard Grid */}
      <div className="max-w-7xl mx-auto py-8 space-y-12">
        
        {/* ARTBOARD 1: Web-sahifa Loyihasi (Home & Hero View) */}
        {(activeBoardTab === 'all' || activeBoardTab === 'desktop') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-amber-400 text-red-950 font-black flex items-center justify-center text-sm">
                  01
                </span>
                <div>
                  <h3 className="font-heading font-black text-xl text-white">
                    {t.presentation.screen1}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Sunny Yellow banner, Start Joys brending, 3D render & trust faktori
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToScreen('home');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <span>Ekranga o'tish</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Visual Screen Mockup */}
            <div className="bg-slate-900 p-4 sm:p-6 rounded-3xl border-2 border-slate-700 shadow-2xl">
              <div className="w-full bg-white rounded-2xl p-4 text-slate-900 border border-slate-200 space-y-4">
                {/* Header Mockup */}
                <div className="bg-amber-400 p-2 rounded-xl flex items-center justify-between text-xs font-bold text-red-950">
                  <span>START JOYS • EN 1176 XAVFSIZLIK</span>
                  <span>+998 (71) 200-45-75</span>
                </div>
                {/* Hero snippet mockup */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-amber-50/60 p-4 rounded-xl">
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold bg-amber-200 text-red-900 px-2 py-0.5 rounded-full">
                      №1 Maydonchalar Zavodi
                    </span>
                    <h4 className="font-heading font-black text-lg text-slate-900 leading-tight">
                      Biz Start Joys barcha yoshdagi bolalar uchun xavfsiz va quvnoq maydonchalar yaratamiz!
                    </h4>
                    <p className="text-xs text-slate-600">
                      Sariq qafasli minoralar, qizil spiral slaydlar va trampolin arenalari.
                    </p>
                  </div>
                  <div className="h-40 rounded-xl overflow-hidden bg-slate-100">
                    <PlaygroundCanvasRender
                      colors={{ tower: '#FFC700', slide: '#DC2626', roof: '#0284C7', frame: '#FFC700', pads: '#16A34A' }}
                      lang={lang}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ARTBOARD 2 & 3: Customizer & Mobile Viewport Split */}
        {(activeBoardTab === 'all' || activeBoardTab === 'mobile' || activeBoardTab === 'palette') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* 3D Palitra & Konstruktor (7 cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-red-600 text-white font-black flex items-center justify-center text-sm">
                    03
                  </span>
                  <div>
                    <h3 className="font-heading font-black text-lg text-white">
                      {t.presentation.screen3}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Sariq, Qizil, Ko'k, Yashil, Binafsha ranglar interaktiv palitrasi
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateToScreen('order');
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold flex items-center gap-1.5"
                >
                  <span>Konstruktor</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="bg-slate-900 p-4 rounded-3xl border border-slate-700">
                <div className="bg-white p-4 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="flex items-center gap-1 text-red-600">
                      <Palette className="w-4 h-4" />
                      Rang palitrasini tanlash
                    </span>
                    <span className="text-emerald-700">Narx avtomatik hisoblanadi</span>
                  </div>

                  <div className="h-44 rounded-xl overflow-hidden">
                    <PlaygroundCanvasRender
                      colors={{ tower: '#8B5CF6', slide: '#EC4899', roof: '#F97316', frame: '#8B5CF6', pads: '#FBBF24' }}
                      lang={lang}
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="w-6 h-6 rounded-full bg-amber-400 shadow-xs" />
                    <span className="w-6 h-6 rounded-full bg-red-600 shadow-xs" />
                    <span className="w-6 h-6 rounded-full bg-sky-500 shadow-xs" />
                    <span className="w-6 h-6 rounded-full bg-emerald-500 shadow-xs" />
                    <span className="w-6 h-6 rounded-full bg-purple-600 shadow-xs" />
                    <span className="text-[11px] font-bold text-slate-600 ml-2">
                      Barcha elementlar real vaqtda yangilanadi
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobil Versiya (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-black flex items-center justify-center text-sm">
                    04
                  </span>
                  <div>
                    <h3 className="font-heading font-black text-lg text-white">
                      {t.presentation.screen4}
                    </h3>
                    <p className="text-xs text-slate-400">
                      iOS / Android 44px+ touch interfeysi
                    </p>
                  </div>
                </div>
              </div>

              {/* Smartphone Frame Mockup */}
              <div className="flex justify-center">
                <div className="w-72 bg-slate-950 p-3 rounded-[40px] border-4 border-slate-700 shadow-2xl relative">
                  {/* Speaker Notch */}
                  <div className="w-24 h-4 bg-slate-850 rounded-full mx-auto mb-2" />
                  
                  {/* Mobile Screen Container */}
                  <div className="bg-white rounded-[28px] overflow-hidden text-slate-900 text-xs p-3 space-y-3">
                    <div className="bg-amber-400 p-2 rounded-xl flex items-center justify-between font-bold text-[10px]">
                      <span>START JOYS</span>
                      <span>UZ / RU</span>
                    </div>

                    <div className="p-2 bg-amber-50 rounded-xl space-y-1">
                      <span className="text-[9px] font-black text-red-600 uppercase">Toshkent City Park</span>
                      <p className="text-[10px] font-bold leading-tight">6.8m Sariq Qafas & Qizil Spiral Slayd</p>
                    </div>

                    <div className="h-28 rounded-lg overflow-hidden bg-slate-100">
                      <PlaygroundCanvasRender
                        colors={{ tower: '#FFC700', slide: '#DC2626', roof: '#0284C7', frame: '#FFC700', pads: '#16A34A' }}
                        lang={lang}
                      />
                    </div>

                    <button
                      type="button"
                      className="w-full py-2 rounded-xl bg-red-600 text-white font-bold text-[11px] text-center shadow-xs"
                    >
                      Buyurtma berish
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ARTBOARD 5: Admin Panel Mockup */}
        {(activeBoardTab === 'all' || activeBoardTab === 'admin') && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-sky-600 text-white font-black flex items-center justify-center text-sm">
                  05
                </span>
                <div>
                  <h3 className="font-heading font-black text-xl text-white">
                    {t.presentation.screen5}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Boshqaruv Paneli, Loyiha Qo'shish, Buyurtmalar jadvali va Dizayn sozlamalari
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToScreen('admin');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-bold flex items-center gap-1.5"
              >
                <span>Admin Panelga o'tish</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-slate-900 p-6 rounded-3xl border border-slate-700 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-bold">
                <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 text-amber-400">
                  <span>Loyiha Qo'shish:</span>
                  <p className="text-slate-300 font-normal text-[11px] mt-0.5">Drag-and-drop rasm, UZ/RU sarlavhalar, rang palitrasi kiritish</p>
                </div>
                <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 text-red-400">
                  <span>Buyurtmalar Jadvali:</span>
                  <p className="text-slate-300 font-normal text-[11px] mt-0.5">«Barcha rang variantlarini tahrirlash mumkin» tegi bilan</p>
                </div>
                <div className="p-3 bg-slate-800 rounded-xl border border-slate-700 text-emerald-400">
                  <span>Dizayn Sozlamalari:</span>
                  <p className="text-slate-300 font-normal text-[11px] mt-0.5">1 m² bo'yicha narxlar va aloqa kanallari konfiguratsiyasi</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};

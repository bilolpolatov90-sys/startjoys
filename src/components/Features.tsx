import React from 'react';
import { ShieldCheck, Palette, Wrench, Sparkles, Check, Award, Compass, Truck } from 'lucide-react';
import { Language, PageId } from '../types';
import { translations } from '../translations';
import { SAFETY_STANDARDS } from '../data/mockData';

interface FeaturesProps {
  setCurrentPage: (page: PageId) => void;
  lang: Language;
}

export const Features: React.FC<FeaturesProps> = ({ setCurrentPage, lang }) => {
  const t = translations[lang];

  const featureCards = [
    {
      id: 'safety',
      title: t.features.f1_title,
      description: t.features.f1_desc,
      icon: ShieldCheck,
      color: 'emerald',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      iconBg: 'bg-emerald-600',
      badge: 'EN 1176 & GOST',
      bulletsUz: [
        "Yumaloqlangan xavfsiz qirralar",
        "Toksik bo'lmagan oziq-ovqat plastmassasi",
        "Zilzilaga va kuchli shamolga chidamlilik",
        "Zarbani yutuvchi EPDM pol qoplamalari"
      ],
      bulletsRu: [
        "Скругленные травмобезопасные углы",
        "Нетоксичный пищевой эко-пластик",
        "Сейсмостойкость и устойчивость к ветру",
        "Ударопоглощающие EPDM покрытия"
      ]
    },
    {
      id: 'design',
      title: t.features.f2_title,
      description: t.features.f2_desc,
      icon: Palette,
      color: 'amber',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      iconBg: 'bg-amber-500',
      badge: '3D Max & VR',
      bulletsUz: [
        "Har qanday hudud o'lchamiga moslash",
        "Sariq, qizil, ko'k, yashil erkin palitra",
        "Tematik o'yin majmualari (Qal'a, O'rmon, Kosmos)",
        "24 soat ichida bepul 3D loyiha"
      ],
      bulletsRu: [
        "Адаптация под любые габариты участка",
        "Свободная палитра цветов (желтый, красный, синий)",
        "Тематические комплексы (Замок, Джунгли, Космос)",
        "Бесплатный 3D проект за 24 часа"
      ]
    },
    {
      id: 'service',
      title: t.features.f3_title,
      description: t.features.f3_desc,
      icon: Wrench,
      color: 'red',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      iconBg: 'bg-red-600',
      badge: '3 Yillik Kafolat',
      bulletsUz: [
        "O'zbekiston bo'ylab bepul professional montaj",
        "36 oylik to'liq rasmiy kafolat",
        "Rejali texnik ko'rik va diagnostika",
        "Doimiy ehtiyot qismlar mavjudligi"
      ],
      bulletsRu: [
        "Бесплатный профессиональный монтаж по РУз",
        "36 месяцев официальной гарантии",
        "Плановое техническое обслуживание",
        "Постоянное наличие оригинальных запчастей"
      ]
    }
  ];

  return (
    <section id="features-section" className="py-16 sm:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-red-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.features.badge}</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
            {t.features.title}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            {lang === 'uz'
              ? "Start Joys — bu xalqaro muhandislik tajribasi va O'zbekiston iqlimiga moslashtirilgan o'yin maydonchalari yetakchisi"
              : "Start Joys — это европейское качество и материалы, адаптированные к солнечному климату Узбекистана"}
          </p>
        </div>

        {/* 3 Main Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featureCards.map((card) => {
            const Icon = card.icon;
            const bullets = lang === 'uz' ? card.bulletsUz : card.bulletsRu;
            return (
              <div
                key={card.id}
                id={`feature-card-${card.id}`}
                className={`p-6 sm:p-8 rounded-3xl border-2 ${card.borderColor} ${card.bgColor} transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5 flex flex-col justify-between`}
              >
                <div>
                  {/* Top Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-14 h-14 rounded-2xl ${card.iconBg} flex items-center justify-center text-white shadow-md`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white text-slate-800 text-xs font-bold shadow-2xs border border-slate-200">
                      {card.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-heading font-black text-2xl text-slate-900 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>

                  {/* Bullets */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-200/60">
                    {bullets.map((b, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-slate-800">
                        <Check className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPage('order');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full py-2.5 rounded-xl bg-white hover:bg-slate-900 hover:text-white text-slate-800 font-bold text-xs shadow-2xs border border-slate-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>{lang === 'uz' ? "Hisob-kitob qilish" : "Рассчитать стоимость"}</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Safety Standards Verification Strip */}
        <div className="mt-12 p-6 rounded-3xl bg-slate-900 text-white shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {SAFETY_STANDARDS.map((std, i) => (
            <div key={i} className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-red-950 flex items-center justify-center shrink-0 font-bold">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-amber-400 font-black text-sm tracking-wide block">
                  {std.code}
                </span>
                <h4 className="font-bold text-white text-sm">
                  {lang === 'uz' ? std.titleUz : std.titleRu}
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  {lang === 'uz' ? std.descriptionUz : std.descriptionRu}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

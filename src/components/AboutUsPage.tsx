import React from 'react';
import { 
  Sparkles, Award, ShieldCheck, Wrench, Factory, HeartHandshake, 
  CheckCircle2, Users, Building2, Layers, Check 
} from 'lucide-react';
import { Language, PageId } from '../types';
import { translations } from '../translations';
import { TEAM_MEMBERS, SAFETY_STANDARDS } from '../data/mockData';

interface AboutUsPageProps {
  setCurrentPage: (page: PageId) => void;
  lang: Language;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({
  setCurrentPage,
  lang,
}) => {
  const t = translations[lang];

  return (
    <div id="about-us-page" className="py-12 sm:py-20 bg-white">
      
      {/* 1. Hero / Company Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-300 text-red-950 text-xs font-black uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-red-700" />
              <span>{lang === 'uz' ? "Start Joys Haqida" : "О Компании Start Joys"}</span>
            </div>

            <h1 className="font-heading font-black text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
              {lang === 'uz'
                ? "O'zbekistonda bolalar quvonchi va xavfsizligini barpo etuvchi yetakchi brend"
                : "Лидер в создании безопасного и яркого детства по всему Узбекистану"}
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {lang === 'uz'
                ? "Start Joys 2018 yildan buyon bolalar maydonchalari, spiral slaydlar, ochiq va yopiq attraksion majmualari hamda trampolin zonalarini loyihalash, ishlab chiqarish va o'rnatish bilan shug'ullanadi. Bizning maqsadimiz — har bir bolaga baxtli xotiralar, ota-onalarga esa to'liq xotirjamlik tuhfa etishdir."
                : "С 2018 года компания Start Joys проектирует, производит и устанавливает современные детские игровые комплексы, спиральные горки и батутные арены. Мы гарантируем бескомпромиссную надежность по европейским нормам EN 1176."}
            </p>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <span className="font-heading font-black text-2xl text-red-600">150+</span>
                <p className="text-xs font-bold text-slate-700 mt-0.5">
                  {lang === 'uz' ? "Katta Obyektlar" : "Сданных Комплексов"}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                <span className="font-heading font-black text-2xl text-amber-500">10,000+ m²</span>
                <p className="text-xs font-bold text-slate-700 mt-0.5">
                  {lang === 'uz' ? "EPDM Pol Qoplamasi" : "EPDM Покрытия"}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center col-span-2 sm:col-span-1">
                <span className="font-heading font-black text-2xl text-emerald-600">100%</span>
                <p className="text-xs font-bold text-slate-700 mt-0.5">
                  {lang === 'uz' ? "Xavfsizlik Kafolati" : "Гарантия Качества"}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-300">
              <img
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80"
                alt="Start Joys Factory and Playground"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="px-3 py-1 rounded-full bg-amber-400 text-red-950 font-black text-xs inline-block mb-1">
                    START JOYS FACTORY
                  </span>
                  <p className="text-white font-bold text-sm">
                    {lang === 'uz' ? "Toshkent shahridagi eng yirik ishlab chiqarish bazasi" : "Крупнейшая производственная база в Ташкенте"}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Manufacturing & Technology Process */}
      <section className="bg-amber-50/50 py-16 border-y border-amber-200/80 mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900">
              {lang === 'uz' ? "Ishlab chiqarish va Sifat Nazorati" : "Производство и Контроль Качества"}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              {lang === 'uz'
                ? "Har bir detal zamonaviy Germaniya va Yaponiya dastgohlarida tayyorlanadi"
                : "Каждая деталь изготавливается на высокоточном оборудовании с ЧПУ"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                titleUz: "3D Modellashtirish",
                titleRu: "3D Моделирование",
                descUz: "Buyurtmachi hududiga mos ravishda barcha yuklamalar va xavfsizlik masofalarini hisoblagan holda 3D arxitektura.",
                descRu: "Разработка индивидуального 3D проекта с точным расчетом зон безопасности.",
                icon: Layers,
              },
              {
                step: "02",
                titleUz: "Lazer Kesish & Payvandlash",
                titleRu: "Лазерная Резка и Сварка",
                descUz: "Robotlashtirilgan CNC lazer yordamida zanglamas po'lat quvurlar o'ta aniqlikda kesiladi va silliqlanadi.",
                descRu: "Высокоточная лазерная резка толстостенных труб и роботизированная сварка швов.",
                icon: Factory,
              },
              {
                step: "03",
                titleUz: "HDPE & Polimer Bo'yash",
                titleRu: "HDPE Пластик & Порошковая Окраска",
                descUz: "Quyoshda o'chmaydigan UV-himoyali ekologik HDPE plastmassa va 200°C da pishiriladigan polimer kukun bo'yoq.",
                descRu: "Антивандальный UV-стойкий пластик HDPE и полимерно-порошковая окраска в термокамерах.",
                icon: Sparkles,
              },
              {
                step: "04",
                titleUz: "Montaj & EPDM Qoplama",
                titleRu: "Монтаж и EPDM Покрытие",
                descUz: "Tajribali brigadamiz tomonidan poydevor qo'yish, uskunalar montaji va monolit xavfsiz rezina pol yotqizish.",
                descRu: "Профессиональный монтаж опор, анкеровка и заливка бесшовного резинового пола.",
                icon: Wrench,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white border-2 border-amber-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-heading font-black text-2xl text-amber-500">{item.step}</span>
                      <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="font-heading font-black text-lg text-slate-900 mb-2">
                      {lang === 'uz' ? item.titleUz : item.titleRu}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                      {lang === 'uz' ? item.descUz : item.descRu}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BIZNING JAMOA (OUR TEAM) SECTION (Prompt Requirement) */}
      <section id="our-team-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-100 text-red-700 text-xs font-black uppercase tracking-wider mb-2.5">
            <Users className="w-3.5 h-3.5" />
            <span>{t.team.badge}</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
            {t.team.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            {t.team.subtitle}
          </p>
        </div>

        {/* Team Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {TEAM_MEMBERS.map((member) => {
            const role = lang === 'uz' ? member.roleUz : member.roleRu;
            const exp = lang === 'uz' ? member.experienceUz : member.experienceRu;
            const bio = lang === 'uz' ? member.bioUz : member.bioRu;

            return (
              <div
                key={member.id}
                id={`team-member-${member.id}`}
                className="bg-white rounded-3xl overflow-hidden border-2 border-amber-200 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col group"
              >
                {/* Photo container */}
                <div className="aspect-[4/4] overflow-hidden bg-slate-100 relative">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-2 right-2 bg-amber-400 text-red-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-xs">
                    {exp}
                  </div>
                </div>

                {/* Info body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-heading font-black text-lg text-slate-900 group-hover:text-red-600 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-red-600 font-bold text-xs mb-2">
                      {role}
                    </p>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      {bio}
                    </p>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100">
                    {member.skills.map((skill, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 text-[10px] font-semibold text-slate-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Bottom CTA banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-heading font-black text-2xl sm:text-3xl">
              {lang === 'uz' ? "O'z maydonchangizni yaratishga tayyormisiz?" : "Готовы создать уникальную площадку?"}
            </h3>
            <p className="text-white/90 text-sm sm:text-base max-w-xl">
              {lang === 'uz'
                ? "Mutaxassisimiz hududingizga bepul borib o'lchov oladi va 24 soat ichida 3D maket taqdim etadi."
                : "Наш специалист бесплатно приедет на ваш объект для замеров и подготовит 3D проект за 24 часа."}
            </p>
          </div>

          <button
            type="button"
            id="about-cta-order-btn"
            onClick={() => {
              setCurrentPage('order');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 px-8 py-4 rounded-2xl bg-white hover:bg-amber-100 text-red-700 font-heading font-black text-sm sm:text-base shadow-lg transition-all cursor-pointer"
          >
            {lang === 'uz' ? "Loyihani Hisoblash →" : "Рассчитать Проект →"}
          </button>
        </div>
      </section>

    </div>
  );
};

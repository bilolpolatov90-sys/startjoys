import React, { useState } from 'react';
import { 
  Sparkles, Search, Filter, MapPin, Maximize2, Users, Calendar, 
  Palette, ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, X 
} from 'lucide-react';
import { Language, PageId, ProjectCategory, ProjectItem } from '../types';
import { translations } from '../translations';
import { INITIAL_PROJECTS } from '../data/mockData';

interface ProjectsPageProps {
  setCurrentPage: (page: PageId) => void;
  lang: Language;
  onSelectProjectToCustomize?: (project: ProjectItem) => void;
  projectsList: ProjectItem[];
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  setCurrentPage,
  lang,
  onSelectProjectToCustomize,
  projectsList,
}) => {
  const t = translations[lang];
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: t.latestProjects.all },
    { id: 'outdoor', label: t.latestProjects.outdoor },
    { id: 'trampoline', label: t.latestProjects.trampoline },
    { id: 'indoor', label: t.latestProjects.indoor },
    { id: 'school', label: t.latestProjects.school },
  ];

  const filtered = projectsList.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const title = lang === 'uz' ? p.titleUz : p.titleRu;
    const desc = lang === 'uz' ? p.descriptionUz : p.descriptionRu;
    const loc = p.location;
    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="completed-projects-page" className="py-12 sm:py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-300 text-red-950 text-xs font-black uppercase tracking-wider mb-2.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-red-700" />
            <span>{lang === 'uz' ? "Bajarilgan Loyihalar Portfoliosi" : "Портфолио Выполненных Проектов"}</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-slate-900 tracking-tight">
            {lang === 'uz' ? "Bizning Muvaffaqiyatli Loyihalarimiz" : "Наши Успешно Сданные Проекты"}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            {lang === 'uz'
              ? "Toshkent City, Magic City, Samarqand, Buxoro va boshqa shaharlarda topshirilgan 150 dan ortiq xavfsiz bolalar maydonchalari"
              : "Более 150 безопасных и ярких детских игровых площадок, сданных в Ташкенте, Самарканде, Бухаре и других городах"}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white p-4 rounded-3xl shadow-md border-2 border-amber-200/80 mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                id={`portfolio-cat-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-slate-700 hover:text-red-600 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              id="portfolio-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'uz' ? "Loyiha yoki shaharni qidirish..." : "Поиск по проектам или городам..."}
              className="w-full pl-9.5 pr-4 py-2 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((project) => {
            const title = lang === 'uz' ? project.titleUz : project.titleRu;
            const description = lang === 'uz' ? project.descriptionUz : project.descriptionRu;
            const highlightTag = lang === 'uz' ? project.highlightTagUz : project.highlightTagRu;

            return (
              <div
                key={project.id}
                id={`portfolio-item-${project.id}`}
                className="bg-white rounded-3xl overflow-hidden border-2 border-amber-200 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col group"
              >
                {/* Image container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={project.imageUrl}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

                  {/* Highlight tag */}
                  {highlightTag && (
                    <div className="absolute top-3 left-3 bg-amber-400 text-red-950 text-[11px] font-black px-3 py-1 rounded-full shadow-sm">
                      {highlightTag}
                    </div>
                  )}

                  {/* Color Swatch Dots */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
                    <span className="w-3 h-3 rounded-full border border-white" style={{ backgroundColor: project.palette.primary }} />
                    <span className="w-3 h-3 rounded-full border border-white" style={{ backgroundColor: project.palette.secondary }} />
                    <span className="w-3 h-3 rounded-full border border-white" style={{ backgroundColor: project.palette.accent }} />
                  </div>

                  {/* Location */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{project.location}</span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-black text-xl text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
                      {title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                      {description}
                    </p>

                    {/* Specs badges */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700 bg-amber-50/70 p-3 rounded-xl border border-amber-200/60">
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{project.areaM2} m²</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-red-600 shrink-0" />
                        <span>{project.capacityKids} {lang === 'uz' ? "bola" : "детей"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      id={`portfolio-view-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer text-center"
                    >
                      {t.latestProjects.detailsBtn}
                    </button>
                    <button
                      type="button"
                      id={`portfolio-customize-${project.id}`}
                      onClick={() => {
                        if (onSelectProjectToCustomize) {
                          onSelectProjectToCustomize(project);
                        }
                        setCurrentPage('order');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer text-center flex items-center justify-center gap-1"
                    >
                      <Palette className="w-3.5 h-3.5 text-amber-300" />
                      <span>{lang === 'uz' ? "Moslashtirish" : "Настроить"}</span>
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state if search has no results */}
        {filtered.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-500 text-base font-bold">
              {lang === 'uz' ? "Ushbu qidiruv bo'yicha loyiha topilmadi" : "По вашему запросу ничего не найдено"}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-3 px-4 py-2 rounded-xl bg-amber-400 text-red-950 font-bold text-xs cursor-pointer"
            >
              {lang === 'uz' ? "Barcha loyihalarni ko'rsatish" : "Сбросить фильтры"}
            </button>
          </div>
        )}

      </div>

      {/* Modal Detail */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-amber-300 relative p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              id="portfolio-modal-close"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-slate-100">
              <img
                src={selectedProject.imageUrl}
                alt={lang === 'uz' ? selectedProject.titleUz : selectedProject.titleRu}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-amber-400 text-red-950 text-xs font-bold">
                  {selectedProject.location}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  {selectedProject.completionDate}
                </span>
              </div>

              <h3 className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                {lang === 'uz' ? selectedProject.titleUz : selectedProject.titleRu}
              </h3>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {lang === 'uz' ? selectedProject.descriptionUz : selectedProject.descriptionRu}
              </p>

              {/* Features */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <h4 className="text-xs font-black text-red-900 uppercase tracking-wider mb-2">
                  {lang === 'uz' ? "Asosiy parametrlar:" : "Основные параметры:"}
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 font-semibold">
                  {(lang === 'uz' ? selectedProject.featuresUz : selectedProject.featuresRu).map((feat, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Color Customization Badge */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900 text-white">
                <div className="flex items-center gap-2.5">
                  <Palette className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold">
                    {t.caseStudy.colorOption}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full border-2 border-white" style={{ backgroundColor: selectedProject.palette.primary }} />
                  <span className="w-4 h-4 rounded-full border-2 border-white" style={{ backgroundColor: selectedProject.palette.secondary }} />
                  <span className="w-4 h-4 rounded-full border-2 border-white" style={{ backgroundColor: selectedProject.palette.accent }} />
                </div>
              </div>

              <button
                type="button"
                id="portfolio-modal-customize-action"
                onClick={() => {
                  if (onSelectProjectToCustomize) {
                    onSelectProjectToCustomize(selectedProject);
                  }
                  setSelectedProject(null);
                  setCurrentPage('order');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{lang === 'uz' ? "Ushbu loyihani sozlash & Buyurtma berish" : "Настроить этот проект и оформить заказ"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

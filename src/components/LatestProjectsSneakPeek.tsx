import React, { useState } from 'react';
import { ArrowRight, Sparkles, MapPin, Maximize2, Users, Calendar, ShieldCheck, Palette, X } from 'lucide-react';
import { Language, PageId, ProjectCategory, ProjectItem } from '../types';
import { translations } from '../translations';
import { INITIAL_PROJECTS } from '../data/mockData';

interface LatestProjectsSneakPeekProps {
  setCurrentPage: (page: PageId) => void;
  lang: Language;
  onSelectProjectToCustomize?: (project: ProjectItem) => void;
}

export const LatestProjectsSneakPeek: React.FC<LatestProjectsSneakPeekProps> = ({
  setCurrentPage,
  lang,
  onSelectProjectToCustomize,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const t = translations[lang];

  const categories: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: t.latestProjects.all },
    { id: 'outdoor', label: t.latestProjects.outdoor },
    { id: 'trampoline', label: t.latestProjects.trampoline },
    { id: 'indoor', label: t.latestProjects.indoor },
    { id: 'school', label: t.latestProjects.school },
  ];

  const filteredProjects = activeCategory === 'all'
    ? INITIAL_PROJECTS
    : INITIAL_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="latest-projects-section" className="py-16 sm:py-20 bg-amber-50/40 relative border-y border-amber-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-200/90 text-red-800 text-xs font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.latestProjects.badge}</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
              {t.latestProjects.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl">
              {t.latestProjects.subtitle}
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                id={`cat-filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-slate-700 hover:text-red-600 hover:bg-slate-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => {
            const title = lang === 'uz' ? project.titleUz : project.titleRu;
            const description = lang === 'uz' ? project.descriptionUz : project.descriptionRu;
            const highlightTag = lang === 'uz' ? project.highlightTagUz : project.highlightTagRu;

            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className="bg-white rounded-3xl overflow-hidden border-2 border-amber-200/80 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col group"
              >
                {/* Image Container with Badges */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={project.imageUrl}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                  {/* Top Highlight Tag */}
                  {highlightTag && (
                    <div className="absolute top-3 left-3 bg-amber-400 text-red-950 text-[11px] font-black px-3 py-1 rounded-full shadow-sm">
                      {highlightTag}
                    </div>
                  )}

                  {/* Color Palette Indicators on Image */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                    <span className="text-[10px] text-white font-semibold mr-1">
                      {lang === 'uz' ? "Palitra:" : "Цвета:"}
                    </span>
                    <span className="w-3.5 h-3.5 rounded-full border border-white" style={{ backgroundColor: project.palette.primary }} />
                    <span className="w-3.5 h-3.5 rounded-full border border-white" style={{ backgroundColor: project.palette.secondary }} />
                    <span className="w-3.5 h-3.5 rounded-full border border-white" style={{ backgroundColor: project.palette.accent }} />
                  </div>

                  {/* Location Pin */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-xs font-semibold drop-shadow-sm">
                    <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{project.location}</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-black text-xl text-slate-900 mb-2 group-hover:text-red-600 transition-colors">
                      {title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed">
                      {description}
                    </p>

                    {/* Specs Pills */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700 mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span>{project.areaM2} m²</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-red-500 shrink-0" />
                        <span>{project.capacityKids} {lang === 'uz' ? "bola" : "детей"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-2 flex items-center gap-2">
                    <button
                      type="button"
                      id={`view-details-${project.id}`}
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors cursor-pointer text-center"
                    >
                      {t.latestProjects.detailsBtn}
                    </button>

                    <button
                      type="button"
                      id={`customize-project-${project.id}`}
                      onClick={() => {
                        if (onSelectProjectToCustomize) {
                          onSelectProjectToCustomize(project);
                        }
                        setCurrentPage('order');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer text-center flex items-center justify-center gap-1"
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

        {/* View All Projects Bottom Banner */}
        <div className="mt-12 text-center">
          <button
            type="button"
            id="view-all-projects-full-btn"
            onClick={() => {
              setCurrentPage('projects');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-amber-400 hover:bg-amber-500 active:scale-95 text-red-950 font-black text-sm sm:text-base shadow-md hover:shadow-lg transition-all border-2 border-amber-300 cursor-pointer"
          >
            <span>{lang === 'uz' ? "Barcha Bajarilgan Loyihalarni Ko'rish (150+)" : "Смотреть все выполненные проекты (150+)"}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-4 border-amber-300 relative p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              id="close-modal-btn"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-slate-100">
              <img
                src={selectedProject.imageUrl}
                alt={lang === 'uz' ? selectedProject.titleUz : selectedProject.titleRu}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Modal Title & Badges */}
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

              {/* Key Features List */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <h4 className="text-xs font-black text-red-900 uppercase tracking-wider mb-2">
                  {lang === 'uz' ? "Loyiha parametrlari va jihozlar:" : "Параметры и комплектация:"}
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

              {/* Color Palette Notice */}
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

              {/* Action Buttons inside Modal */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  id="modal-customize-btn"
                  onClick={() => {
                    if (onSelectProjectToCustomize) {
                      onSelectProjectToCustomize(selectedProject);
                    }
                    setSelectedProject(null);
                    setCurrentPage('order');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{lang === 'uz' ? "Ushbu loyihani sozlash & Buyurtma" : "Настроить этот проект и заказать"}</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

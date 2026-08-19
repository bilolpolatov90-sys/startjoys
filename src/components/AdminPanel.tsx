import React, { useState } from 'react';
import { 
  LayoutDashboard, PlusCircle, ShoppingBag, Settings, MessageSquare, 
  ArrowLeft, Upload, Check, Trash2, Eye, ShieldCheck, Palette, 
  TrendingUp, Users, Clock, Filter, Sparkles, CheckCircle2, Edit3 
} from 'lucide-react';
import { Language, CustomPlaygroundOrder, ProjectItem, ContactInquiry, PageId } from '../types';
import { translations } from '../translations';

interface AdminPanelProps {
  lang: Language;
  setCurrentPage: (page: PageId) => void;
  orders: CustomPlaygroundOrder[];
  onUpdateOrderStatus: (orderId: string, status: CustomPlaygroundOrder['status']) => void;
  projects: ProjectItem[];
  onAddProject: (project: ProjectItem) => void;
  inquiries?: ContactInquiry[];
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  lang,
  setCurrentPage,
  orders,
  onUpdateOrderStatus,
  projects,
  onAddProject,
  inquiries = [],
}) => {
  const t = translations[lang];
  const [activeTab, setActiveTab] = useState<'dashboard' | 'addProject' | 'orders' | 'settings' | 'contacts'>('dashboard');

  // Add Project Form State
  const [uzTitle, setUzTitle] = useState('');
  const [ruTitle, setRuTitle] = useState('');
  const [category, setCategory] = useState<'outdoor' | 'indoor' | 'trampoline' | 'school'>('outdoor');
  const [location, setLocation] = useState('');
  const [areaM2, setAreaM2] = useState(150);
  const [capacity, setCapacity] = useState(40);
  const [ageGroup, setAgeGroup] = useState('3 – 12 yosh');
  const [descUz, setDescUz] = useState('');
  const [descRu, setDescRu] = useState('');
  const [paletteDesc, setPaletteDesc] = useState("Sariq qafas, Qizil spiral, Moviy tom");
  const [primaryColor, setPrimaryColor] = useState('#FFC700');
  const [secondaryColor, setSecondaryColor] = useState('#DC2626');
  const [accentColor, setAccentColor] = useState('#0284C7');
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80");
  const [projectAddedToast, setProjectAddedToast] = useState(false);

  // Orders Filter
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  const filteredOrders = orderStatusFilter === 'all'
    ? orders
    : orders.filter((o) => o.status === orderStatusFilter);

  // Calculate Dashboard KPIs
  const totalRevenue = orders.reduce((sum, o) => sum + (o.estimatedBudgetUzs || 0), 0);
  const newOrdersCount = orders.filter((o) => o.status === 'new').length;
  const inProductionCount = orders.filter((o) => o.status === 'in_production').length;

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uzTitle) return;

    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      titleUz: uzTitle,
      titleRu: ruTitle || uzTitle,
      category,
      location: location || "Toshkent shahri",
      areaM2: Number(areaM2),
      capacityKids: Number(capacity),
      ageRange: ageGroup,
      completionDate: "2026 yil",
      descriptionUz: descUz || "Zamonaviy Start Joys bolalar maydonchasi.",
      descriptionRu: descRu || "Современный игровой комплекс Start Joys.",
      featuresUz: [paletteDesc, "EN 1176 xavfsizlik standarti", "EPDM xavfsiz qoplama"],
      featuresRu: [paletteDesc, "Европейский стандарт EN 1176", "EPDM покрытие"],
      imageUrl,
      palette: {
        primary: primaryColor,
        secondary: secondaryColor,
        accent: accentColor,
      },
      isFeatured: true,
      highlightTagUz: "Yangi Loyiha",
      highlightTagRu: "Новый Проект",
    };

    onAddProject(newProj);
    setProjectAddedToast(true);
    setTimeout(() => setProjectAddedToast(false), 4000);

    // Reset fields
    setUzTitle('');
    setRuTitle('');
    setDescUz('');
    setDescRu('');
  };

  return (
    <div id="admin-panel-container" className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row">
      
      {/* 1. SIDEBAR NAVIGATION (Uzbek Text: Boshqaruv Paneli, Loyiha Qo'shish, Buyurtmalar, Dizayn Sozlamalari, Kontaktlar) */}
      <aside className="w-full md:w-64 lg:w-72 bg-slate-950 border-r border-slate-800 p-5 flex flex-col justify-between shrink-0">
        <div className="space-y-6">
          
          {/* Admin Header Branding */}
          <div className="flex items-center gap-3 pb-5 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-red-950 font-heading font-black text-xl flex items-center justify-center shadow-sm">
              SJ
            </div>
            <div>
              <span className="font-heading font-black text-lg text-white block leading-tight">
                START <span className="text-amber-400">JOYS</span>
              </span>
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                {t.admin.nav.dashboard}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <button
              type="button"
              id="admin-nav-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 cursor-pointer ${
                activeTab === 'dashboard'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4 text-amber-300" />
              <span>{t.admin.nav.dashboard}</span>
            </button>

            <button
              type="button"
              id="admin-nav-add-project"
              onClick={() => setActiveTab('addProject')}
              className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 cursor-pointer ${
                activeTab === 'addProject'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <PlusCircle className="w-4 h-4 text-amber-300" />
              <span>{t.admin.nav.addProject}</span>
            </button>

            <button
              type="button"
              id="admin-nav-orders"
              onClick={() => setActiveTab('orders')}
              className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span>{t.admin.nav.orders}</span>
              </div>
              {newOrdersCount > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-amber-400 text-red-950 font-black text-[10px]">
                  {newOrdersCount}
                </span>
              )}
            </button>

            <button
              type="button"
              id="admin-nav-settings"
              onClick={() => setActiveTab('settings')}
              className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-3 cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Settings className="w-4 h-4 text-amber-300" />
              <span>{t.admin.nav.designSettings}</span>
            </button>

            <button
              type="button"
              id="admin-nav-contacts"
              onClick={() => setActiveTab('contacts')}
              className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                activeTab === 'contacts'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-amber-300" />
                <span>{t.admin.nav.contacts}</span>
              </div>
              {inquiries.length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold text-[10px]">
                  {inquiries.length}
                </span>
              )}
            </button>
          </nav>

        </div>

        {/* Back to Public Site Link */}
        <div className="pt-6 border-t border-slate-800">
          <button
            type="button"
            id="admin-back-to-site-btn"
            onClick={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer border border-slate-700"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.admin.nav.backToSite}</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <main className="flex-1 p-6 sm:p-8 lg:p-10 overflow-y-auto bg-slate-900">
        
        {/* TAB 1: DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in">
            <div>
              <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
                {t.admin.title}
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                {t.admin.subtitle}
              </p>
            </div>

            {/* 4 Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 shadow-md">
                <span className="text-xs text-slate-400 font-bold block">{t.admin.stats.activeOrders}</span>
                <span className="font-heading font-black text-3xl text-amber-400 mt-1 block">{orders.length}</span>
                <span className="text-[11px] text-emerald-400 font-semibold mt-2 block">
                  +{newOrdersCount} {lang === 'uz' ? "yangi so'rov" : "новых"}
                </span>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 shadow-md">
                <span className="text-xs text-slate-400 font-bold block">{t.admin.stats.totalProjects}</span>
                <span className="font-heading font-black text-3xl text-red-400 mt-1 block">{projects.length}</span>
                <span className="text-[11px] text-slate-400 font-semibold mt-2 block">
                  {lang === 'uz' ? "Portfolioda faol" : "В портфолио"}
                </span>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 shadow-md">
                <span className="text-xs text-slate-400 font-bold block">{t.admin.stats.totalRevenue}</span>
                <span className="font-heading font-black text-xl sm:text-2xl text-emerald-400 mt-1 block truncate">
                  {(totalRevenue / 1000000).toFixed(1)}M UZS
                </span>
                <span className="text-[11px] text-slate-400 font-semibold mt-2 block">
                  {lang === 'uz' ? "Jami hisoblangan" : "Общая сумма"}
                </span>
              </div>

              <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700 shadow-md">
                <span className="text-xs text-slate-400 font-bold block">{t.admin.stats.clientsInReview}</span>
                <span className="font-heading font-black text-3xl text-sky-400 mt-1 block">{inProductionCount}</span>
                <span className="text-[11px] text-amber-400 font-semibold mt-2 block">
                  {lang === 'uz' ? "Ishlab chiqarishda" : "В производстве"}
                </span>
              </div>
            </div>

            {/* Recent Orders Sneakpeek */}
            <div className="bg-slate-800/60 p-6 rounded-3xl border border-slate-700 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-black text-lg text-white">
                  {lang === 'uz' ? "So'nggi kelib tushgan buyurtmalar" : "Свежие заказы"}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="text-xs font-bold text-amber-400 hover:text-amber-300 cursor-pointer"
                >
                  {lang === 'uz' ? "Barchasini ko'rish →" : "Смотреть все →"}
                </button>
              </div>

              <div className="space-y-2">
                {orders.slice(0, 3).map((ord) => (
                  <div key={ord.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-amber-400">{ord.id}</span>
                      <span className="font-semibold text-white">{ord.customerName}</span>
                      <span className="text-slate-400">({ord.phone})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-emerald-400">{ord.estimatedBudgetUzs.toLocaleString()} UZS</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-300 font-bold text-[10px]">
                        {ord.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LOYIHA QO'SHISH (ADD PROJECT SCREEN) */}
        {activeTab === 'addProject' && (
          <div className="space-y-6 animate-in fade-in max-w-4xl">
            <div>
              <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
                {t.admin.addProjectForm.title}
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                {t.admin.addProjectForm.subtitle}
              </p>
            </div>

            {projectAddedToast && (
              <div className="p-4 rounded-2xl bg-emerald-950 border border-emerald-500 text-emerald-200 flex items-center gap-2 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span>{t.admin.addProjectForm.successMsg}</span>
              </div>
            )}

            <form onSubmit={handleCreateProject} className="bg-slate-800/80 p-6 sm:p-8 rounded-3xl border border-slate-700 space-y-6">
              
              {/* Drag and Drop Image Upload Icon area (Prompt requirement) */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-2">
                  {t.admin.addProjectForm.dropImage}
                </label>
                <div className="border-2 border-dashed border-slate-600 hover:border-amber-400 rounded-2xl p-6 text-center cursor-pointer transition-colors bg-slate-900/50">
                  <Upload className="w-8 h-8 text-amber-400 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-300">
                    {lang === 'uz' ? "Maydoncha rasmini bu yerga sudrab tashlang yoki bosing" : "Перетащите фото площадки или нажмите для выбора"}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-1">PNG, JPG, WebP (Maksimal 10MB)</p>
                </div>
              </div>

              {/* Uzbek & Russian Titles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.admin.addProjectForm.uzTitle} *
                  </label>
                  <input
                    type="text"
                    required
                    value={uzTitle}
                    onChange={(e) => setUzTitle(e.target.value)}
                    placeholder="Masalan: Magic City O'yin Maydoni"
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.admin.addProjectForm.ruTitle}
                  </label>
                  <input
                    type="text"
                    value={ruTitle}
                    onChange={(e) => setRuTitle(e.target.value)}
                    placeholder="Например: Игровая площадка Magic City"
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Category, Location, Area, Capacity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.admin.addProjectForm.category}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  >
                    <option value="outdoor">{lang === 'uz' ? "Ochiq maydon" : "Открытая площадка"}</option>
                    <option value="trampoline">{lang === 'uz' ? "Trampolin zonasi" : "Батутная арена"}</option>
                    <option value="indoor">{lang === 'uz' ? "Yopiq labirint" : "Крытый лабиринт"}</option>
                    <option value="school">{lang === 'uz' ? "Bog'cha/Maktab" : "Детсад/Школа"}</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.admin.addProjectForm.location}
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Toshkent sh."
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.admin.addProjectForm.area}
                  </label>
                  <input
                    type="number"
                    value={areaM2}
                    onChange={(e) => setAreaM2(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.admin.addProjectForm.capacity}
                  </label>
                  <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Color palette custom details input (Prompt Requirement) */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">
                  {t.admin.addProjectForm.paletteLabel}
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    value={paletteDesc}
                    onChange={(e) => setPaletteDesc(e.target.value)}
                    placeholder="Sariq qafas, Qizil spiral, Moviy tom"
                    className="flex-1 p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                  {/* Quick Color Pickers */}
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    title="Primary"
                    className="w-9 h-9 rounded-lg bg-transparent cursor-pointer border border-slate-700"
                  />
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={(e) => setSecondaryColor(e.target.value)}
                    title="Secondary"
                    className="w-9 h-9 rounded-lg bg-transparent cursor-pointer border border-slate-700"
                  />
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    title="Accent"
                    className="w-9 h-9 rounded-lg bg-transparent cursor-pointer border border-slate-700"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.admin.addProjectForm.descUz}
                  </label>
                  <textarea
                    rows={3}
                    value={descUz}
                    onChange={(e) => setDescUz(e.target.value)}
                    placeholder="Loyiha haqida batafsil..."
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">
                    {t.admin.addProjectForm.descRu}
                  </label>
                  <textarea
                    rows={3}
                    value={descRu}
                    onChange={(e) => setDescRu(e.target.value)}
                    placeholder="Описание проекта..."
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:ring-2 focus:ring-amber-400 focus:outline-none resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                id="save-new-project-btn"
                className="w-full py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <PlusCircle className="w-5 h-5 text-amber-300" />
                <span>{t.admin.addProjectForm.saveBtn}</span>
              </button>

            </form>
          </div>
        )}

        {/* TAB 3: BUYURTMALAR (ORDERS TABLE SCREEN) */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
                  {t.admin.ordersTable.title}
                </h1>
                {/* Distinct Prompt Label: "Barcha rang variantlarini tahrirlash mumkin" */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 font-bold text-xs border border-amber-400/40 mt-1">
                  <Palette className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.admin.ordersTable.notice}</span>
                </span>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none"
                >
                  <option value="all">{lang === 'uz' ? "Barcha holatlar" : "Все статусы"}</option>
                  <option value="new">{t.admin.ordersTable.statusNew}</option>
                  <option value="reviewing">{t.admin.ordersTable.statusReviewing}</option>
                  <option value="in_production">{t.admin.ordersTable.statusProduction}</option>
                  <option value="installed">{t.admin.ordersTable.statusInstalled}</option>
                </select>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-slate-800/80 rounded-3xl border border-slate-700 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider text-[11px]">
                    <tr>
                      <th className="p-4">{t.admin.ordersTable.colDate}</th>
                      <th className="p-4">{t.admin.ordersTable.colClient}</th>
                      <th className="p-4">{t.admin.ordersTable.colType}</th>
                      <th className="p-4">{t.admin.ordersTable.colPalette}</th>
                      <th className="p-4">{t.admin.ordersTable.colAmount}</th>
                      <th className="p-4">{t.admin.ordersTable.colStatus}</th>
                      <th className="p-4 text-right">{t.admin.ordersTable.colAction}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/60">
                    {filteredOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-slate-750/50 transition-colors">
                        <td className="p-4 text-slate-300 font-mono">
                          {ord.createdAt}
                          <span className="block text-[10px] text-amber-400 font-bold">{ord.id}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-white block">{ord.customerName}</span>
                          <span className="text-slate-400 text-[11px] block">{ord.phone}</span>
                          <span className="text-slate-500 text-[10px] block">{ord.region}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-bold text-slate-200 block">{ord.projectType.toUpperCase()}</span>
                          <span className="text-amber-400 text-[11px] block">{ord.customAreaM2} m²</span>
                        </td>
                        <td className="p-4">
                          {/* Live Swatch Preview in Table */}
                          <div className="flex items-center gap-1">
                            <span className="w-3.5 h-3.5 rounded-full border border-white/50" title="Tower" style={{ backgroundColor: ord.customColors?.tower || '#FFC700' }} />
                            <span className="w-3.5 h-3.5 rounded-full border border-white/50" title="Slide" style={{ backgroundColor: ord.customColors?.slide || '#DC2626' }} />
                            <span className="w-3.5 h-3.5 rounded-full border border-white/50" title="Roof" style={{ backgroundColor: ord.customColors?.roof || '#0284C7' }} />
                            <span className="w-3.5 h-3.5 rounded-full border border-white/50" title="Frame" style={{ backgroundColor: ord.customColors?.frame || '#FFC700' }} />
                          </div>
                          <span className="text-[10px] text-slate-400 mt-1 block">
                            {lang === 'uz' ? "Tahrirlash mumkin" : "Редактируемо"}
                          </span>
                        </td>
                        <td className="p-4 font-bold text-emerald-400">
                          {ord.estimatedBudgetUzs.toLocaleString()} UZS
                        </td>
                        <td className="p-4">
                          <select
                            value={ord.status}
                            onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as any)}
                            className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs font-bold text-white focus:outline-none"
                          >
                            <option value="new">{t.admin.ordersTable.statusNew}</option>
                            <option value="reviewing">{t.admin.ordersTable.statusReviewing}</option>
                            <option value="in_production">{t.admin.ordersTable.statusProduction}</option>
                            <option value="installed">{t.admin.ordersTable.statusInstalled}</option>
                            <option value="cancelled">{t.admin.ordersTable.statusCancelled}</option>
                          </select>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            type="button"
                            onClick={() => alert(`Buyurtmachi: ${ord.customerName}\nTel: ${ord.phone}\nQo'shimcha istaklar: ${ord.notes || 'Yo\'q'}`)}
                            className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition-colors"
                            title="Tafsilotlar"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DIZAYN SOZLAMALARI */}
        {activeTab === 'settings' && (
          <div className="space-y-6 animate-in fade-in max-w-3xl">
            <div>
              <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
                {t.admin.nav.designSettings}
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                {lang === 'uz' ? "Narxlar kalkulyatsiyasi va ranglar bazasi sozlamalari" : "Настройки базовых цен и цветовых параметров"}
              </p>
            </div>

            <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700 space-y-4 text-xs sm:text-sm">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div>
                  <span className="font-bold text-white block">{lang === 'uz' ? "Ochiq maydoncha 1 m² bazaviy narxi" : "Базовая цена открытой площадки за 1 м²"}</span>
                  <span className="text-slate-400 text-xs">Standard Start Joys 3D konstruktsiya</span>
                </div>
                <input
                  type="text"
                  defaultValue="650 000 UZS"
                  className="w-36 p-2 rounded-xl bg-slate-900 border border-slate-700 text-right font-mono font-bold text-amber-400"
                />
              </div>

              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div>
                  <span className="font-bold text-white block">{lang === 'uz' ? "EPDM quyma xavfsiz pol 1 m²" : "Бесшовное EPDM покрытие за 1 м²"}</span>
                  <span className="text-slate-400 text-xs">15-20mm ikki qatlamli rezina</span>
                </div>
                <input
                  type="text"
                  defaultValue="280 000 UZS"
                  className="w-36 p-2 rounded-xl bg-slate-900 border border-slate-700 text-right font-mono font-bold text-emerald-400"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div>
                  <span className="font-bold text-white block">{lang === 'uz' ? "Tezkor Hotline Raqami" : "Номер горячей линии"}</span>
                  <span className="text-slate-400 text-xs">Sayt tepa qismida chiqadi</span>
                </div>
                <input
                  type="text"
                  defaultValue="+998 (71) 200-45-75"
                  className="w-44 p-2 rounded-xl bg-slate-900 border border-slate-700 text-right font-mono font-bold text-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: KONTAKTLAR & XABARLAR */}
        {activeTab === 'contacts' && (
          <div className="space-y-6 animate-in fade-in max-w-4xl">
            <div>
              <h1 className="font-heading font-black text-2xl sm:text-3xl text-white">
                {t.admin.nav.contacts}
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">
                {lang === 'uz' ? "Sayt kontakt formasidan kelib tushgan xabarlar" : "Сообщения с формы обратной связи"}
              </p>
            </div>

            <div className="space-y-3">
              {inquiries.length === 0 ? (
                <div className="p-8 text-center bg-slate-800/50 rounded-2xl border border-slate-700 text-slate-400 text-xs">
                  {lang === 'uz' ? "Hozircha yangi xabarlar yo'q" : "Новых сообщений пока нет"}
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div key={inq.id} className="p-4 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{inq.fullName} ({inq.phone})</span>
                      <span className="text-slate-400">{inq.createdAt}</span>
                    </div>
                    <p className="text-amber-300 font-bold text-xs">{inq.subject}</p>
                    <p className="text-slate-300 text-xs">{inq.message || 'Xabar matni yo\'q'}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

      </main>

    </div>
  );
};

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, Palette, Check, Calculator, Download, CheckCircle2, 
  Send, Phone, User, Mail, MapPin, FileText, RefreshCw, AlertCircle, ShieldCheck
} from 'lucide-react';
import { Language, CustomPlaygroundOrder, ProjectItem } from '../types';
import { translations } from '../translations';
import { COLOR_PALETTES, COLOR_SWATCHES } from '../data/mockData';
import { PlaygroundCanvasRender } from './PlaygroundCanvasRender';

interface PlaygroundCustomizerProps {
  lang: Language;
  onAddOrder: (order: CustomPlaygroundOrder) => void;
  prefillProject?: ProjectItem | null;
}

export const PlaygroundCustomizer: React.FC<PlaygroundCustomizerProps> = ({
  lang,
  onAddOrder,
  prefillProject,
}) => {
  const t = translations[lang];

  // 1. Project Type & Dimensions
  const [projectType, setProjectType] = useState<'outdoor' | 'indoor' | 'trampoline' | 'combined'>('outdoor');
  const [sizeCategory, setSizeCategory] = useState<'small' | 'medium' | 'large' | 'custom'>('medium');
  const [customAreaM2, setCustomAreaM2] = useState<number>(100);

  // 2. Color Palette & Component Customization
  const [selectedPaletteId, setSelectedPaletteId] = useState<string>('classic-startjoys');
  const [customColors, setCustomColors] = useState({
    tower: '#FFC700',
    slide: '#DC2626',
    roof: '#0284C7',
    frame: '#FFC700',
    pads: '#16A34A',
  });
  const [activePart, setActivePart] = useState<'tower' | 'slide' | 'roof' | 'frame' | 'pads'>('slide');

  // 3. Ground surface & Add-ons
  const [groundSurface, setGroundSurface] = useState<'epdm_rubber' | 'artificial_turf' | 'soft_tiles' | 'none'>('epdm_rubber');
  const [addons, setAddons] = useState({
    hasShadeCanopy: true,
    hasSafetyFencing: true,
    hasLighting: false,
    hasBenchesAndBins: true,
    hasInclusiveEquipment: false,
  });

  // 4. Customer Contact Info
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('Toshkent shahri');
  const [notes, setNotes] = useState('');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<CustomPlaygroundOrder | null>(null);
  const [formErrors, setFormErrors] = useState<{ name?: string; phone?: string }>({});

  // Sync size presets to area
  const handleSizeChange = (cat: 'small' | 'medium' | 'large' | 'custom') => {
    setSizeCategory(cat);
    if (cat === 'small') setCustomAreaM2(40);
    if (cat === 'medium') setCustomAreaM2(100);
    if (cat === 'large') setCustomAreaM2(280);
  };

  // Sync preset palette selection
  const handlePresetSelect = (presetId: string) => {
    setSelectedPaletteId(presetId);
    const preset = COLOR_PALETTES.find((p) => p.id === presetId);
    if (preset) {
      setCustomColors({
        tower: preset.towerColor,
        slide: preset.slideColor,
        roof: preset.roofColor,
        frame: preset.frameColor,
        pads: preset.padColor,
      });
    }
  };

  // Individual color swatch click
  const handleColorSwatchClick = (hex: string) => {
    setCustomColors((prev) => ({
      ...prev,
      [activePart]: hex,
    }));
    setSelectedPaletteId('custom');
  };

  // If prefilled from a project
  useEffect(() => {
    if (prefillProject) {
      setProjectType(prefillProject.category === 'school' ? 'outdoor' : prefillProject.category as 'outdoor' | 'indoor' | 'trampoline' | 'combined');
      setCustomAreaM2(prefillProject.areaM2);
      setCustomColors({
        tower: prefillProject.palette.primary,
        slide: prefillProject.palette.secondary,
        roof: prefillProject.palette.accent,
        frame: prefillProject.palette.primary,
        pads: '#16A34A',
      });
      setNotes(`Asoslangan loyiha: ${lang === 'uz' ? prefillProject.titleUz : prefillProject.titleRu}`);
    }
  }, [prefillProject]);

  // Price Calculation Logic in UZS
  const calculateEstimatedPrice = () => {
    let basePricePerM2 = 650000; // Base ~650k UZS per m²
    if (projectType === 'indoor') basePricePerM2 = 750000;
    if (projectType === 'trampoline') basePricePerM2 = 820000;
    if (projectType === 'combined') basePricePerM2 = 900000;

    let total = customAreaM2 * basePricePerM2;

    // Ground surface
    if (groundSurface === 'epdm_rubber') total += customAreaM2 * 280000;
    if (groundSurface === 'artificial_turf') total += customAreaM2 * 180000;
    if (groundSurface === 'soft_tiles') total += customAreaM2 * 140000;

    // Addons
    if (addons.hasShadeCanopy) total += 12000000;
    if (addons.hasSafetyFencing) total += 8500000;
    if (addons.hasLighting) total += 6000000;
    if (addons.hasBenchesAndBins) total += 4500000;
    if (addons.hasInclusiveEquipment) total += 15000000;

    return Math.round(total);
  };

  const estimatedBudget = calculateEstimatedPrice();

  // Form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { name?: string; phone?: string } = {};

    if (!customerName.trim()) {
      errors.name = lang === 'uz' ? "Ismingizni kiriting" : "Введите ваше имя";
    }
    if (!phone.trim() || phone.length < 9) {
      errors.phone = lang === 'uz' ? "Telefon raqamingizni to'liq kiriting" : "Введите корректный номер телефона";
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    const newOrder: CustomPlaygroundOrder = {
      id: `ORD-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString().split('T')[0],
      customerName,
      phone,
      email: email || 'Aloqa orqali',
      region,
      projectType,
      sizeCategory,
      customAreaM2,
      groundSurface,
      selectedPaletteId,
      customColors: { ...customColors },
      additionalOptions: { ...addons },
      estimatedBudgetUzs: estimatedBudget,
      notes,
      status: 'new',
    };

    setTimeout(() => {
      onAddOrder(newOrder);
      setSubmittedOrder(newOrder);
      setIsSubmitting(false);

      // Confetti burst for joyful customer celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFC700', '#DC2626', '#0284C7', '#16A34A', '#8B5CF6'],
        });
      } catch (err) {
        // silent
      }
    }, 600);
  };

  return (
    <section id="customizer-section" className="py-12 sm:py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Header Banner */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-amber-300 text-red-950 text-xs font-black uppercase tracking-wider mb-2.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-red-700 animate-spin" style={{ animationDuration: '6s' }} />
            <span>{t.customizer.badge}</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-5xl text-slate-900 tracking-tight">
            {t.customizer.title}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            {t.customizer.subtitle}
          </p>
        </div>

        {/* Confirmation Modal upon Submission */}
        {submittedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
            <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border-4 border-amber-300 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-heading font-black text-2xl sm:text-3xl text-slate-900">
                {t.customizer.successTitle}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t.customizer.successDesc}
              </p>

              {/* Order Receipt Card */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-left space-y-2 text-xs sm:text-sm text-slate-800">
                <div className="flex justify-between border-b border-amber-200/80 pb-2">
                  <span className="text-slate-500 font-bold">{lang === 'uz' ? "Buyurtma kodi:" : "Код заказа:"}</span>
                  <span className="font-black text-red-600">{submittedOrder.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'uz' ? "Mijoz:" : "Клиент:"}</span>
                  <span className="font-bold">{submittedOrder.customerName} ({submittedOrder.phone})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{lang === 'uz' ? "Hudud & Maydon:" : "Регион & Площадь:"}</span>
                  <span className="font-bold">{submittedOrder.region} — {submittedOrder.customAreaM2} m²</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-amber-200/80">
                  <span className="text-slate-600 font-black">{lang === 'uz' ? "Dastlabki hisob:" : "Сумма расчета:"}</span>
                  <span className="font-heading font-black text-lg text-emerald-700">
                    {submittedOrder.estimatedBudgetUzs.toLocaleString()} UZS
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <button
                  type="button"
                  id="download-order-pdf-btn"
                  onClick={() => {
                    window.print();
                  }}
                  className="w-full py-3 rounded-xl bg-slate-900 text-amber-300 hover:bg-black font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  <Download className="w-4 h-4 text-amber-400" />
                  <span>{t.customizer.downloadSummary}</span>
                </button>
                <button
                  type="button"
                  id="close-success-order-btn"
                  onClick={() => setSubmittedOrder(null)}
                  className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-red-950 font-bold text-xs shadow-xs cursor-pointer"
                >
                  {t.customizer.anotherOrder}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2-Column Customizer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Real-Time Interactive Visualizer & Swatch Picker (7 cols on lg) */}
          <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-24">
            
            {/* Live Visualizer Card */}
            <div className="bg-white p-4 sm:p-5 rounded-3xl shadow-xl border-2 border-amber-200">
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-red-600" />
                  <span className="text-xs font-black text-slate-800 uppercase tracking-wide">
                    {lang === 'uz' ? "Jonli 3D Vizualizatsiya" : "Живая 3D Визуализация"}
                  </span>
                </div>
                <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
                  {customAreaM2} m² • {projectType.toUpperCase()}
                </span>
              </div>

              {/* Render Component with Selected Colors */}
              <PlaygroundCanvasRender
                colors={customColors}
                structureType={projectType}
                activeElementPart={activePart}
                onSelectPart={(part) => setActivePart(part)}
                lang={lang}
              />
            </div>

            {/* CRUCIAL PALETTE SELECTOR SECTION (Prompt Requirement: "Rang palitrasini tanlash") */}
            <div id="palette-selector-card" className="bg-white p-6 rounded-3xl shadow-lg border-2 border-amber-300 space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-black text-xl text-slate-900 flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-600"></span>
                    <span>{t.customizer.paletteSectionTitle}</span>
                  </h3>
                  <span className="text-xs font-bold text-slate-500">
                    {lang === 'uz' ? "Start Joys Standarti" : "Стандарт Start Joys"}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {t.customizer.paletteSectionDesc}
                </p>
              </div>

              {/* Preset Theme Buttons */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-700 block">
                  {t.customizer.presetThemes}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {COLOR_PALETTES.map((preset) => {
                    const isSelected = selectedPaletteId === preset.id;
                    const name = lang === 'uz' ? preset.nameUz : preset.nameRu;
                    const desc = lang === 'uz' ? preset.descriptionUz : preset.descriptionRu;

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        id={`preset-palette-${preset.id}`}
                        onClick={() => handlePresetSelect(preset.id)}
                        className={`p-3 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'border-amber-500 bg-amber-50/70 shadow-sm ring-2 ring-amber-400/30'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-black text-slate-900">{name}</span>
                          {isSelected && <Check className="w-4 h-4 text-red-600" />}
                        </div>
                        {/* Swatch dots */}
                        <div className="flex items-center gap-1.5">
                          <span className="w-4 h-4 rounded-full border border-white shadow-2xs" style={{ backgroundColor: preset.towerColor }} />
                          <span className="w-4 h-4 rounded-full border border-white shadow-2xs" style={{ backgroundColor: preset.slideColor }} />
                          <span className="w-4 h-4 rounded-full border border-white shadow-2xs" style={{ backgroundColor: preset.roofColor }} />
                          <span className="w-4 h-4 rounded-full border border-white shadow-2xs" style={{ backgroundColor: preset.padColor }} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Individual Element Fine Tuning & Color Swatches (Red, Blue, Yellow, Green, Purple) */}
              <div className="pt-3 border-t border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700">
                    {t.customizer.customColorAdjust}
                  </span>
                  <div className="flex items-center gap-1">
                    {(['slide', 'tower', 'roof', 'frame', 'pads'] as const).map((partKey) => (
                      <button
                        key={partKey}
                        type="button"
                        id={`select-part-${partKey}`}
                        onClick={() => setActivePart(partKey)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          activePart === partKey
                            ? 'bg-red-600 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {partKey === 'slide' && t.customizer.partSlide}
                        {partKey === 'tower' && t.customizer.partTower}
                        {partKey === 'roof' && t.customizer.partRoof}
                        {partKey === 'frame' && t.customizer.partFrame}
                        {partKey === 'pads' && t.customizer.partPads}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Swatches Grid */}
                <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                  {COLOR_SWATCHES.map((swatch) => {
                    const isCurrentForActive = customColors[activePart] === swatch.hex;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        id={`swatch-btn-${swatch.id}`}
                        onClick={() => handleColorSwatchClick(swatch.hex)}
                        title={lang === 'uz' ? swatch.nameUz : swatch.nameRu}
                        className={`w-9 h-9 rounded-xl border-2 transition-all flex items-center justify-center shadow-xs cursor-pointer ${
                          isCurrentForActive
                            ? 'border-slate-900 scale-110 ring-2 ring-red-500'
                            : 'border-white hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      >
                        {isCurrentForActive && <Check className="w-4 h-4 text-white drop-shadow-md" />}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT: Customization Options & Order Form (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6">
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* STEP 1: Type & Size Selection */}
              <div className="bg-white p-6 rounded-3xl shadow-lg border-2 border-amber-200 space-y-4">
                <h3 className="font-heading font-black text-lg text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-red-950 flex items-center justify-center text-xs font-black">
                    1
                  </span>
                  <span>{t.customizer.step1}</span>
                </h3>

                {/* Project Type Options */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">
                    {t.customizer.projectTypeLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(['outdoor', 'indoor', 'trampoline', 'combined'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        id={`type-opt-${type}`}
                        onClick={() => setProjectType(type)}
                        className={`p-2.5 rounded-xl border-2 text-left text-xs font-bold transition-all cursor-pointer ${
                          projectType === type
                            ? 'bg-red-50 border-red-600 text-red-950 shadow-2xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        {t.customizer.types[type]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Category */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <label className="text-xs font-bold text-slate-700 block">
                    {t.customizer.sizeCategoryLabel}
                  </label>
                  <div className="grid grid-cols-1 gap-1.5">
                    {(['small', 'medium', 'large', 'custom'] as const).map((size) => (
                      <button
                        key={size}
                        type="button"
                        id={`size-opt-${size}`}
                        onClick={() => handleSizeChange(size)}
                        className={`p-2.5 rounded-xl border text-left text-xs font-semibold transition-all cursor-pointer flex items-center justify-between ${
                          sizeCategory === size
                            ? 'bg-amber-100/80 border-amber-500 text-slate-900 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span>{t.customizer.sizes[size]}</span>
                        {sizeCategory === size && <Check className="w-4 h-4 text-red-600" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Exact Area Slider / Input */}
                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                    <span>{t.customizer.areaInputLabel}</span>
                    <span className="text-red-600 font-black text-sm bg-red-50 px-2 py-0.5 rounded-lg">
                      {customAreaM2} m²
                    </span>
                  </div>
                  <input
                    type="range"
                    id="area-slider-input"
                    min="20"
                    max="600"
                    step="5"
                    value={customAreaM2}
                    onChange={(e) => {
                      setCustomAreaM2(Number(e.target.value));
                      setSizeCategory('custom');
                    }}
                    className="w-full accent-red-600 cursor-pointer"
                  />
                </div>
              </div>

              {/* STEP 3: Surface & Additional Add-ons */}
              <div className="bg-white p-6 rounded-3xl shadow-lg border-2 border-amber-200 space-y-4">
                <h3 className="font-heading font-black text-lg text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-red-950 flex items-center justify-center text-xs font-black">
                    3
                  </span>
                  <span>{t.customizer.step3}</span>
                </h3>

                {/* Ground surface */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">
                    {t.customizer.surfaceTitle}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(['epdm_rubber', 'artificial_turf', 'soft_tiles', 'none'] as const).map((surf) => (
                      <button
                        key={surf}
                        type="button"
                        id={`surface-opt-${surf}`}
                        onClick={() => setGroundSurface(surf)}
                        className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer ${
                          groundSurface === surf
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {surf === 'epdm_rubber' && t.customizer.surfaces.epdm}
                        {surf === 'artificial_turf' && t.customizer.surfaces.turf}
                        {surf === 'soft_tiles' && t.customizer.surfaces.tiles}
                        {surf === 'none' && t.customizer.surfaces.none}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Addon Checkboxes */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <label className="text-xs font-bold text-slate-700 block">
                    {t.customizer.optionsTitle}
                  </label>
                  <div className="space-y-2">
                    {[
                      { key: 'hasShadeCanopy', label: t.customizer.optCanopy },
                      { key: 'hasSafetyFencing', label: t.customizer.optFencing },
                      { key: 'hasLighting', label: t.customizer.optLighting },
                      { key: 'hasBenchesAndBins', label: t.customizer.optBenches },
                      { key: 'hasInclusiveEquipment', label: t.customizer.optInclusive },
                    ].map((opt) => (
                      <label
                        key={opt.key}
                        className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors text-xs font-semibold text-slate-800"
                      >
                        <input
                          type="checkbox"
                          checked={(addons as any)[opt.key]}
                          onChange={(e) => setAddons((prev) => ({ ...prev, [opt.key]: e.target.checked }))}
                          className="w-4 h-4 rounded text-red-600 focus:ring-red-500 accent-red-600"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* STEP 4: Customer Details & Final Order Submission */}
              <div className="bg-white p-6 rounded-3xl shadow-xl border-4 border-amber-300 space-y-4">
                <h3 className="font-heading font-black text-lg text-slate-900 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center text-xs font-black">
                    4
                  </span>
                  <span>{t.customizer.formTitle}</span>
                </h3>

                {/* Name */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {t.customizer.nameLabel}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      id="order-name-input"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.customizer.namePlaceholder}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                  {formErrors.name && (
                    <p className="text-[11px] text-red-600 font-bold mt-1">{formErrors.name}</p>
                  )}
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      {t.customizer.phoneLabel}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="tel"
                        id="order-phone-input"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.customizer.phonePlaceholder}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
                      />
                    </div>
                    {formErrors.phone && (
                      <p className="text-[11px] text-red-600 font-bold mt-1">{formErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      {t.customizer.emailLabel}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="email"
                        id="order-email-input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.customizer.emailPlaceholder}
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Region Dropdown */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {t.customizer.regionLabel}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <select
                      id="order-region-select"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium bg-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    >
                      {t.customizer.regions.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes Input Field for Specific details (Prompt requirement) */}
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    {t.customizer.notesLabel}
                  </label>
                  <textarea
                    id="order-notes-input"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.customizer.notesPlaceholder}
                    className="w-full p-3 rounded-xl border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-amber-400 focus:outline-none resize-none"
                  />
                </div>

                {/* Estimated Budget Summary Bar */}
                <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-1">
                  <span className="text-xs text-slate-400 font-bold block">
                    {t.customizer.calcSummary}
                  </span>
                  <div className="flex items-baseline justify-between">
                    <span className="font-heading font-black text-2xl sm:text-3xl text-amber-400">
                      {estimatedBudget.toLocaleString()} UZS
                    </span>
                    <span className="text-[11px] text-emerald-400 font-bold">
                      {lang === 'uz' ? "Montaj va 3D dizayn bepul" : "Монтаж и 3D проект бесплатно"}
                    </span>
                  </div>
                </div>

                {/* Prominent "Buyurtma berish" (Place Order) Button */}
                <button
                  type="submit"
                  id="submit-playground-order-btn"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-red-600 hover:bg-red-700 active:scale-95 text-white font-heading font-black text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 cursor-pointer border-2 border-red-500 disabled:opacity-50"
                >
                  <Send className="w-5 h-5 text-amber-300" />
                  <span>{isSubmitting ? (lang === 'uz' ? "Yuborilmoqda..." : "Отправка...") : t.customizer.submitBtn}</span>
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

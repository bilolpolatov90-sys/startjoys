import React, { useState } from 'react';
import { Eye, Sparkles, Layers, ShieldCheck, Sun, Moon } from 'lucide-react';
import { Language } from '../types';

interface PlaygroundCanvasRenderProps {
  colors: {
    tower: string;
    slide: string;
    roof: string;
    frame: string;
    pads: string;
  };
  structureType?: 'outdoor' | 'indoor' | 'trampoline' | 'combined';
  activeElementPart?: string;
  onSelectPart?: (part: 'tower' | 'slide' | 'roof' | 'frame' | 'pads') => void;
  lang?: Language;
}

export const PlaygroundCanvasRender: React.FC<PlaygroundCanvasRenderProps> = ({
  colors,
  structureType = 'outdoor',
  activeElementPart,
  onSelectPart,
  lang = 'uz',
}) => {
  const [viewAngle, setViewAngle] = useState<'3d' | 'front' | 'night'>('3d');
  const [isHoveredPart, setIsHoveredPart] = useState<string | null>(null);

  const t = {
    uz: {
      interactiveTip: "💡 Maydoncha elementini bosing va rangini o'zgartiring",
      view3D: "Izometrik 3D",
      viewFront: "Old ko'rinish",
      viewNight: "Tungi LED",
      tower: "Minora",
      slide: "Spiral Slayd",
      roof: "Tom",
      frame: "Panjara",
      pads: "Xavfsiz Pol",
      safetyBadge: "EN 1176 Xavfsiz",
      customPalette: "100% Rang Sozlamasi",
    },
    ru: {
      interactiveTip: "💡 Нажмите на элемент площадки, чтобы настроить его цвет",
      view3D: "Изометрия 3D",
      viewFront: "Вид спереди",
      viewNight: "Ночной LED",
      tower: "Башня",
      slide: "Спиральная Горка",
      roof: "Крыша",
      frame: "Решетка",
      pads: "Покрытие",
      safetyBadge: "EN 1176 Безопасно",
      customPalette: "100% Настройка Цвета",
    }
  }[lang];

  return (
    <div id="playground-visualizer-container" className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-b from-sky-50 via-amber-50/40 to-slate-100 border-2 border-amber-200 shadow-xl transition-all duration-300">
      {/* Top Bar with View Toggles and Badges */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20 pointer-events-none">
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/90 text-red-950 text-xs font-bold shadow-sm backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-red-700 animate-spin" style={{ animationDuration: '8s' }} />
            {t.customPalette}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-600/90 text-white text-xs font-semibold shadow-sm backdrop-blur-sm">
            <ShieldCheck className="w-3.5 h-3.5" />
            {t.safetyBadge}
          </span>
        </div>

        {/* View Mode Buttons */}
        <div className="flex items-center gap-1 bg-white/90 p-1 rounded-xl shadow-sm border border-slate-200 backdrop-blur-sm pointer-events-auto">
          <button
            type="button"
            id="view-3d-btn"
            onClick={() => setViewAngle('3d')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg flex items-center gap-1 transition-all ${
              viewAngle === '3d'
                ? 'bg-amber-400 text-red-950 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-3 h-3" />
            <span className="hidden xs:inline">{t.view3D}</span>
          </button>
          <button
            type="button"
            id="view-front-btn"
            onClick={() => setViewAngle('front')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg flex items-center gap-1 transition-all ${
              viewAngle === 'front'
                ? 'bg-amber-400 text-red-950 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span className="hidden xs:inline">{t.viewFront}</span>
          </button>
          <button
            type="button"
            id="view-night-btn"
            onClick={() => setViewAngle('night')}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg flex items-center gap-1 transition-all ${
              viewAngle === 'night'
                ? 'bg-indigo-900 text-amber-300 font-bold shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {viewAngle === 'night' ? <Moon className="w-3 h-3 text-amber-300" /> : <Sun className="w-3 h-3" />}
            <span className="hidden xs:inline">{t.viewNight}</span>
          </button>
        </div>
      </div>

      {/* SVG Canvas Artboard */}
      <div className={`w-full aspect-[4/3] sm:aspect-[16/10] flex items-center justify-center p-2 sm:p-6 transition-colors duration-500 ${viewAngle === 'night' ? 'bg-slate-950' : 'bg-transparent'}`}>
        <svg
          viewBox="0 0 800 560"
          className="w-full h-full max-h-[460px] drop-shadow-md select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradients */}
            <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={viewAngle === 'night' ? '#0f172a' : '#dbeafe'} />
              <stop offset="100%" stopColor={viewAngle === 'night' ? '#1e1b4b' : '#ffffff'} />
            </linearGradient>

            <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>

            <linearGradient id="slideShine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.25)" />
            </linearGradient>

            <filter id="shadowFilter" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodOpacity={viewAngle === 'night' ? '0.6' : '0.15'} floodColor="#000000" />
            </filter>

            <filter id="glowGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Background Decor */}
          <rect x="0" y="0" width="800" height="560" fill="url(#skyGrad)" opacity="0.3" rx="16" />

          {/* Sun or Moon */}
          {viewAngle === 'night' ? (
            <g transform="translate(680, 70)">
              <circle cx="0" cy="0" r="30" fill="#fef08a" filter="url(#glowGlow)" opacity="0.9" />
              <circle cx="10" cy="-6" r="26" fill="#0f172a" />
              {/* Stars */}
              <circle cx="-120" cy="20" r="2" fill="#fff" opacity="0.8" />
              <circle cx="-250" cy="-20" r="2.5" fill="#fde047" opacity="0.9" />
              <circle cx="-400" cy="30" r="1.5" fill="#fff" opacity="0.7" />
              <circle cx="-520" cy="-10" r="2" fill="#fff" opacity="0.8" />
            </g>
          ) : (
            <g transform="translate(700, 70)">
              <circle cx="0" cy="0" r="34" fill="url(#sunGrad)" opacity="0.85" />
              <circle cx="0" cy="0" r="44" fill="#fde047" opacity="0.25" />
            </g>
          )}

          {/* Clouds */}
          {viewAngle !== 'night' && (
            <g fill="#ffffff" opacity="0.75">
              <path d="M 80,80 Q 95,60 120,70 Q 140,55 165,70 Q 185,65 195,85 L 75,85 Z" />
              <path d="M 450,60 Q 465,45 485,55 Q 505,40 525,55 Q 545,50 555,70 L 445,70 Z" />
            </g>
          )}

          {/* GROUND SAFETY SURFACE (Interactive: PAD) */}
          <g
            id="svg-part-pads"
            className="cursor-pointer transition-all duration-300"
            onClick={() => onSelectPart && onSelectPart('pads')}
            onMouseEnter={() => setIsHoveredPart('pads')}
            onMouseLeave={() => setIsHoveredPart(null)}
          >
            {/* Ground Area Ellipse */}
            <ellipse
              cx="400"
              cy="450"
              rx="370"
              ry="80"
              fill={colors.pads}
              filter="url(#shadowFilter)"
              className="transition-colors duration-500"
            />
            {/* Texture rings */}
            <ellipse cx="400" cy="450" rx="350" ry="70" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3" strokeDasharray="8 8" />
            <ellipse cx="400" cy="450" rx="310" ry="58" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="4" />

            {/* Safety zone markers */}
            <circle cx="180" cy="460" r="4" fill="rgba(255,255,255,0.7)" />
            <circle cx="620" cy="460" r="4" fill="rgba(255,255,255,0.7)" />
            <text x="400" y="515" textAnchor="middle" fill={viewAngle === 'night' ? '#94a3b8' : '#334155'} fontSize="11" fontWeight="600" letterSpacing="1">
              EPDM SAFETY ZONE • EN 1176
            </text>
          </g>

          {/* TRAMPOLINE ZONE (Left Side Component) */}
          {(structureType === 'trampoline' || structureType === 'combined' || structureType === 'outdoor') && (
            <g id="trampoline-component" transform="translate(130, 360)">
              {/* Trampoline base ring */}
              <ellipse cx="0" cy="30" rx="70" ry="24" fill="#1e293b" />
              {/* Trampoline spring ring */}
              <ellipse cx="0" cy="24" rx="66" ry="21" fill={colors.frame} className="transition-colors duration-500" />
              {/* Trampoline jumping mat */}
              <ellipse cx="0" cy="22" rx="52" ry="16" fill="#0f172a" />
              {/* Trampoline cross lines */}
              <line x1="-30" y1="22" x2="30" y2="22" stroke="#facc15" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="0" y1="10" x2="0" y2="34" stroke="#facc15" strokeWidth="2" strokeDasharray="4 4" />
              {/* Trampoline safety net posts */}
              <line x1="-60" y1="26" x2="-60" y2="-50" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
              <line x1="60" y1="26" x2="60" y2="-50" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
              <line x1="0" y1="44" x2="0" y2="-40" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
              {/* Safety net mesh */}
              <path d="M -60,-50 Q 0,-60 60,-50 L 60,26 Q 0,44 -60,26 Z" fill="rgba(56, 189, 248, 0.25)" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6 4" />
              <text x="0" y="-62" textAnchor="middle" fill="#0284c7" fontSize="10" fontWeight="bold">TRAMPOLINE ZONE</text>
            </g>
          )}

          {/* SWING SET & CLIMBING BRIDGE (Right Side Component) */}
          <g id="swing-component" transform="translate(630, 340)">
            {/* A-frame posts */}
            <line x1="-50" y1="90" x2="0" y2="-40" stroke={colors.tower} strokeWidth="7" strokeLinecap="round" className="transition-colors duration-500" />
            <line x1="50" y1="90" x2="0" y2="-40" stroke={colors.tower} strokeWidth="7" strokeLinecap="round" className="transition-colors duration-500" />
            <line x1="-28" y1="30" x2="28" y2="30" stroke={colors.frame} strokeWidth="4" className="transition-colors duration-500" />
            {/* Top crossbeam */}
            <rect x="-65" y="-46" width="130" height="12" rx="4" fill={colors.frame} className="transition-colors duration-500" />
            {/* Swing 1 chains and rubber seat */}
            <line x1="-30" y1="-38" x2="-35" y2="45" stroke="#94a3b8" strokeWidth="2.5" />
            <line x1="-10" y1="-38" x2="-15" y2="45" stroke="#94a3b8" strokeWidth="2.5" />
            <rect x="-42" y="45" width="34" height="8" rx="3" fill={colors.slide} className="transition-colors duration-500" />
            {/* Swing 2 (Baby bucket swing) */}
            <line x1="15" y1="-38" x2="15" y2="40" stroke="#94a3b8" strokeWidth="2.5" />
            <line x1="35" y1="-38" x2="35" y2="40" stroke="#94a3b8" strokeWidth="2.5" />
            <path d="M 10,40 L 40,40 L 37,55 L 13,55 Z" fill={colors.roof} className="transition-colors duration-500" />
          </g>

          {/* CONNECTING BRIDGE */}
          <g id="bridge" transform="translate(300, 290)">
            <line x1="-30" y1="0" x2="60" y2="0" stroke="#475569" strokeWidth="4" />
            <line x1="-30" y1="25" x2="60" y2="25" stroke="#475569" strokeWidth="4" />
            {/* Suspension bridge planks */}
            {[-20, -5, 10, 25, 40, 55].map((x, i) => (
              <rect key={i} x={x} y="0" width="9" height="25" fill="#f59e0b" stroke="#b45309" strokeWidth="1" rx="1.5" />
            ))}
            {/* Bridge rope mesh */}
            <path d="M -30,-15 Q 15,-5 60,-15" fill="none" stroke="#ef4444" strokeWidth="3" />
            <line x1="-15" y1="-12" x2="-15" y2="0" stroke="#ef4444" strokeWidth="1.5" />
            <line x1="15" y1="-7" x2="15" y2="0" stroke="#ef4444" strokeWidth="1.5" />
            <line x1="45" y1="-12" x2="45" y2="0" stroke="#ef4444" strokeWidth="1.5" />
          </g>

          {/* MAIN TOWER PLAYGROUND CASTLE STRUCTURE (Central) */}
          <g id="main-tower-group" transform="translate(380, 140)">
            {/* 1. TOWER COLUMNS & PLATFORM (Interactive: TOWER) */}
            <g
              id="svg-part-tower"
              className="cursor-pointer transition-all duration-300"
              onClick={() => onSelectPart && onSelectPart('tower')}
              onMouseEnter={() => setIsHoveredPart('tower')}
              onMouseLeave={() => setIsHoveredPart(null)}
            >
              {/* Main Structural Vertical Posts */}
              <rect x="-85" y="60" width="16" height="230" rx="4" fill={colors.tower} stroke="#78350f" strokeWidth="1" className="transition-colors duration-500" />
              <rect x="-35" y="60" width="16" height="230" rx="4" fill={colors.tower} stroke="#78350f" strokeWidth="1" className="transition-colors duration-500" />
              <rect x="35" y="60" width="16" height="230" rx="4" fill={colors.tower} stroke="#78350f" strokeWidth="1" className="transition-colors duration-500" />
              <rect x="85" y="60" width="16" height="230" rx="4" fill={colors.tower} stroke="#78350f" strokeWidth="1" className="transition-colors duration-500" />

              {/* Lower Deck Platform */}
              <rect x="-95" y="210" width="205" height="18" rx="4" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
              {/* Upper Deck Platform */}
              <rect x="-95" y="120" width="205" height="18" rx="4" fill="#ea580c" stroke="#9a3412" strokeWidth="2" />
            </g>

            {/* 2. THE YELLOW CAGE & SECURITY GRIDS (Interactive: FRAME) */}
            <g
              id="svg-part-frame"
              className="cursor-pointer transition-all duration-300"
              onClick={() => onSelectPart && onSelectPart('frame')}
              onMouseEnter={() => setIsHoveredPart('frame')}
              onMouseLeave={() => setIsHoveredPart(null)}
            >
              {/* Level 2 Security Cage (Iconic Start Joys Grid Cage) */}
              <rect
                x="-85"
                y="65"
                width="185"
                height="55"
                rx="6"
                fill="none"
                stroke={colors.frame}
                strokeWidth="4"
                className="transition-colors duration-500"
              />
              {/* Vertical Bars of the Cage */}
              {[-70, -55, -40, -25, -10, 5, 20, 35, 50, 65, 80].map((bx, idx) => (
                <line
                  key={idx}
                  x1={bx}
                  y1="66"
                  x2={bx}
                  y2="119"
                  stroke={colors.frame}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="transition-colors duration-500"
                />
              ))}

              {/* Level 1 Safety Railings */}
              <rect
                x="-85"
                y="155"
                width="185"
                height="55"
                rx="6"
                fill="none"
                stroke={colors.frame}
                strokeWidth="4"
                className="transition-colors duration-500"
              />
              {[-70, -55, -40, -25, -10, 5, 20, 35, 50, 65, 80].map((bx, idx) => (
                <line
                  key={`l1-${idx}`}
                  x1={bx}
                  y1="156"
                  x2={bx}
                  y2="209"
                  stroke={colors.frame}
                  strokeWidth="2.5"
                  className="transition-colors duration-500"
                />
              ))}

              {/* Decorative Geometric Shapes on Cage Panels */}
              <circle cx="-50" cy="182" r="14" fill="#facc15" opacity="0.9" />
              <polygon points="5,170 17,192 -7,192" fill="#38bdf8" opacity="0.9" />
              <rect x="50" y="170" width="22" height="22" rx="4" fill="#a855f7" opacity="0.9" />
            </g>

            {/* 3. ROOF CANOPY & FLAG (Interactive: ROOF) */}
            <g
              id="svg-part-roof"
              className="cursor-pointer transition-all duration-300"
              onClick={() => onSelectPart && onSelectPart('roof')}
              onMouseEnter={() => setIsHoveredPart('roof')}
              onMouseLeave={() => setIsHoveredPart(null)}
            >
              {/* Pyramid/Pagoda Roof */}
              <polygon
                points="8,-25 -115,65 130,65"
                fill={colors.roof}
                stroke="#1e3a8a"
                strokeWidth="3"
                filter="url(#shadowFilter)"
                className="transition-colors duration-500"
              />
              {/* Roof Ridge Highlights */}
              <polygon points="8,-25 8,65 130,65" fill="rgba(0,0,0,0.15)" />
              <line x1="8" y1="-25" x2="8" y2="65" stroke="rgba(255,255,255,0.4)" strokeWidth="2.5" />

              {/* Playful Flag Pole & Animated Flag */}
              <line x1="8" y1="-25" x2="8" y2="-70" stroke="#e2e8f0" strokeWidth="3.5" />
              <path
                d="M 8,-70 Q 25,-60 45,-70 L 45,-45 Q 25,-35 8,-45 Z"
                fill="#dc2626"
                stroke="#991b1b"
                strokeWidth="1.5"
              />
              <circle cx="8" cy="-72" r="4.5" fill="#facc15" />
            </g>

            {/* 4. CLIMBING WALL & LADDER (Left side of tower) */}
            <g id="climbing-ladder" transform="translate(-85, 138)">
              {/* Climbing wall panel */}
              <polygon points="-50,150 0,0 20,0 -30,150" fill="#047857" stroke="#064e3b" strokeWidth="2" />
              {/* Colorful climbing stones */}
              <circle cx="-10" cy="30" r="5" fill="#facc15" />
              <circle cx="-25" cy="70" r="6" fill="#ef4444" />
              <circle cx="-15" cy="110" r="5.5" fill="#38bdf8" />
              <circle cx="-38" cy="135" r="5" fill="#a855f7" />
            </g>

            {/* 5. THE RED SPIRAL SLIDE & TUBE (Interactive: SLIDE - Key Feature) */}
            <g
              id="svg-part-slide"
              className="cursor-pointer transition-all duration-300"
              onClick={() => onSelectPart && onSelectPart('slide')}
              onMouseEnter={() => setIsHoveredPart('slide')}
              onMouseLeave={() => setIsHoveredPart(null)}
            >
              {/* Slide Entrance Portal */}
              <ellipse cx="65" cy="120" rx="18" ry="24" fill="#1e1b4b" stroke={colors.slide} strokeWidth="4" className="transition-colors duration-500" />

              {/* Spiral Section 1 (Back curl) */}
              <path
                d="M 65,120 C 130,130 175,170 145,210 C 115,250 50,240 70,280"
                fill="none"
                stroke={colors.slide}
                strokeWidth="38"
                strokeLinecap="round"
                filter="url(#shadowFilter)"
                className="transition-colors duration-500"
              />
              {/* Spiral Tube Ribs/Flanges (Realistic Rotary Molded Plastic segments) */}
              <path d="M 125,145 C 135,155 140,170 135,185" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" />
              <path d="M 115,225 C 105,235 90,245 75,255" fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="4" />

              {/* Spiral Section 2 (Front sweep towards ground) */}
              <path
                d="M 70,280 C 90,310 160,320 180,345 L 210,350"
                fill="none"
                stroke={colors.slide}
                strokeWidth="36"
                strokeLinecap="round"
                className="transition-colors duration-500"
              />

              {/* Slide Outlet / Chute Opening */}
              <ellipse cx="205" cy="350" rx="18" ry="14" fill="#0f172a" stroke={colors.slide} strokeWidth="4" className="transition-colors duration-500" />
              <path d="M 195,350 L 225,355 L 230,350 Z" fill={colors.slide} className="transition-colors duration-500" />

              {/* Glossy High-speed Highlight */}
              <path
                d="M 65,112 C 120,122 165,160 138,198 C 110,235 55,228 72,268 C 88,298 150,308 175,334"
                fill="none"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth="6"
                strokeLinecap="round"
              />

              {/* Slide Support Post to Ground */}
              <line x1="140" y1="210" x2="140" y2="340" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
            </g>
          </g>

          {/* NIGHT MODE LED LIGHTING OVERLAY */}
          {viewAngle === 'night' && (
            <g id="night-leds" filter="url(#glowGlow)">
              {/* Roof contour LEDs */}
              <polyline points="265,205 388,115 510,205" fill="none" stroke="#facc15" strokeWidth="3" strokeDasharray="6 8" opacity="0.9" />
              {/* Tower cage fairy lights */}
              <circle cx="340" cy="230" r="3" fill="#38bdf8" />
              <circle cx="380" cy="230" r="3" fill="#f43f5e" />
              <circle cx="420" cy="230" r="3" fill="#34d399" />
              <circle cx="460" cy="230" r="3" fill="#fbbf24" />
              {/* Slide glow */}
              <path d="M 445,260 C 510,270 555,310 525,350 C 495,390 430,380 450,420" fill="none" stroke="#f43f5e" strokeWidth="2" opacity="0.8" />
            </g>
          )}

          {/* INTERACTIVE CALLOUT TAGS */}
          <g id="interactive-labels">
            {/* Slide Label */}
            <g
              transform="translate(560, 310)"
              className="cursor-pointer"
              onClick={() => onSelectPart && onSelectPart('slide')}
            >
              <rect x="-10" y="-12" width="105" height="24" rx="12" fill="#ffffff" stroke={colors.slide} strokeWidth="2" filter="url(#shadowFilter)" />
              <circle cx="4" cy="0" r="5" fill={colors.slide} />
              <text x="16" y="4" fill="#0f172a" fontSize="10" fontWeight="bold">
                {t.slide}
              </text>
            </g>

            {/* Cage Frame Label */}
            <g
              transform="translate(230, 200)"
              className="cursor-pointer"
              onClick={() => onSelectPart && onSelectPart('frame')}
            >
              <rect x="-10" y="-12" width="115" height="24" rx="12" fill="#ffffff" stroke={colors.frame} strokeWidth="2" filter="url(#shadowFilter)" />
              <circle cx="4" cy="0" r="5" fill={colors.frame} />
              <text x="16" y="4" fill="#0f172a" fontSize="10" fontWeight="bold">
                {t.frame}
              </text>
            </g>

            {/* Roof Label */}
            <g
              transform="translate(420, 95)"
              className="cursor-pointer"
              onClick={() => onSelectPart && onSelectPart('roof')}
            >
              <rect x="-10" y="-12" width="85" height="24" rx="12" fill="#ffffff" stroke={colors.roof} strokeWidth="2" filter="url(#shadowFilter)" />
              <circle cx="4" cy="0" r="5" fill={colors.roof} />
              <text x="16" y="4" fill="#0f172a" fontSize="10" fontWeight="bold">
                {t.roof}
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Bottom Floating Interactive Help Bar */}
      <div className="bg-white/95 border-t border-amber-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-2 font-medium text-slate-700">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
          <span>{t.interactiveTip}</span>
        </div>

        {/* Quick Part Select Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: 'tower', label: t.tower, color: colors.tower },
            { id: 'slide', label: t.slide, color: colors.slide },
            { id: 'roof', label: t.roof, color: colors.roof },
            { id: 'frame', label: t.frame, color: colors.frame },
            { id: 'pads', label: t.pads, color: colors.pads },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              id={`quick-part-${item.id}`}
              onClick={() => onSelectPart && onSelectPart(item.id as any)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                activeElementPart === item.id
                  ? 'bg-amber-100 border-amber-500 text-amber-950 ring-2 ring-amber-400/40 shadow-xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shadow-2xs border border-white"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

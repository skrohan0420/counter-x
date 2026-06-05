import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RefreshCw, 
  Sliders, 
  Layout, 
  Sparkles, 
  Plus, 
  Minus, 
  Settings, 
  Layers, 
  Type, 
  Flame, 
  Activity, 
  Grid, 
  Cpu, 
  ChevronDown, 
  ChevronUp, 
  Dices,
  Info 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CounterConfig, 
  INITIAL_CONFIG, 
  CounterStyle, 
  VisualTheme, 
  LayoutStyle, 
  DeltaAnimation 
} from './types';
import { 
  FONTS, 
  THEME_MAP, 
  MOTION_PRESETS, 
  STYLE_DETAILS 
} from './constants';
import { CounterRenderer } from './components/CounterRenderer';
import { DeltaBadge } from './components/DeltaBadge';

export default function App() {
  // 1. Core State
  const [config, setConfig] = useState<CounterConfig>(INITIAL_CONFIG);
  const [currentValue, setCurrentValue] = useState<number>(1280.45);
  const [prevValue, setPrevValue] = useState<number>(1254.10);
  const [isTicking, setIsTicking] = useState<boolean>(false);
  const [tickInterval, setTickInterval] = useState<number>(1.8); // in seconds
  const [activeLayout, setActiveLayout] = useState<LayoutStyle>('single');
  const [customValText, setCustomValText] = useState<string>('1280.45');
  
  // Sidebar accordion panels state
  const [openPanels, setOpenPanels] = useState<Record<string, boolean>>({
    presets: true,
    physics: true,
    typography: false,
    styling: false,
    effects: false,
    rules: false,
  });

  // Track cursor for custom magnetic/glow interactive highlights
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Manage particle triggers
  interface Particle {
    id: number;
    x: number;
    y: number;
    color: string;
    size: number;
  }
  const [particles, setParticles] = useState<Particle[]>([]);

  const setLayout = (layout: LayoutStyle) => {
    setActiveLayout(layout);
    setConfig(prev => ({ ...prev, layout }));
  };

  // 2. Automated tick generator
  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (isTicking) {
      intervalId = setInterval(() => {
        // Generate values from decimals to bulkier integers to showcase precision
        const changeMagnitude = (Math.random() * 250 - 110);
        handleValueChange(currentValue + parseFloat(changeMagnitude.toFixed(2)));
      }, tickInterval * 1000);
    }
    return () => clearInterval(intervalId);
  }, [isTicking, currentValue, tickInterval]);

  // Handle value change & trigger particles
  const handleValueChange = (newVal: number) => {
    setPrevValue(currentValue);
    // restrict excessively long floating points
    const parsed = parseFloat(newVal.toFixed(2));
    setCurrentValue(parsed);
    setCustomValText(parsed.toString());

    // Generate particle bursts on trigger
    if (config.effects.particleBurst) {
      const isUp = parsed >= currentValue;
      const themeColor = isUp ? '#10b981' : '#ef4444'; // Green or Red
      
      const newParticles = Array.from({ length: 15 }).map((_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 200 - 100 + mousePos.x,
        y: Math.random() * 60 - 30 + mousePos.y,
        color: themeColor,
        size: Math.random() * 6 + 4,
      }));
      setParticles(prev => [...prev, ...newParticles].slice(-40));
    }
  };

  // Pre-load specific preset rules
  const handlePresetChange = (presetKey: string) => {
    const selected = MOTION_PRESETS[presetKey];
    if (selected) {
      setConfig(prev => ({
        ...prev,
        duration: selected.duration,
        easing: selected.easing,
        spring: selected.spring,
      }));
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y });
    }
  };

  const togglePanel = (key: string) => {
    setOpenPanels(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Quick modifiers
  const incrementValue = (amount: number) => {
    handleValueChange(currentValue + amount);
  };

  const setRandomValue = () => {
    const min = 100;
    const max = 9999;
    const rand = Math.random() * (max - min) + min;
    handleValueChange(Math.random() > 0.5 ? Math.floor(rand) : parseFloat(rand.toFixed(2)));
  };

  // Layout templates mock variables
  const mockKPIs = [
    { title: 'Monthly Revenue', value: currentValue * 12, prev: prevValue * 12, suffix: '$', desc: 'Realtime annual rate' },
    { title: 'Concurrent Users', value: Math.floor(currentValue * 0.8), prev: Math.floor(prevValue * 0.8), suffix: '', desc: 'Live websockets active' },
    { title: 'API Success Rate', value: parseFloat((95 + (currentValue % 4.9)).toFixed(2)), prev: parseFloat((95 + (prevValue % 4.9)).toFixed(2)), suffix: '%', desc: 'Edge processing speed' },
    { title: 'Server Latency', value: parseFloat((18 + (currentValue % 12)).toFixed(1)), prev: parseFloat((18 + (prevValue % 12)).toFixed(1)), suffix: 'ms', desc: 'Cloud Run performance' }
  ];

  const mockTrading = [
    { pair: 'BTC / USD', value: parseFloat((64000 + (currentValue * 3.5)).toFixed(2)), prev: parseFloat((64000 + (prevValue * 3.5)).toFixed(2)), symbol: 'BTC' },
    { pair: 'ETH / USD', value: parseFloat((3250 + (currentValue * 0.25)).toFixed(2)), prev: parseFloat((3250 + (prevValue * 0.25)).toFixed(2)), symbol: 'ETH' },
    { pair: 'AAPL (Apple Inc.)', value: parseFloat((185 + (currentValue * 0.015)).toFixed(2)), prev: parseFloat((185 + (prevValue * 0.015)).toFixed(2)), symbol: '$' },
    { pair: 'SOL / USD', value: parseFloat((142 + (currentValue * 0.08)).toFixed(2)), prev: parseFloat((142 + (prevValue * 0.08)).toFixed(2)), symbol: 'SOL' }
  ];

  // Derive visual palette based on active config items
  const activeTheme = THEME_MAP[config.theme];
  const outerBg = activeTheme.bg;
  const isDarkBase = config.theme === 'linear' || config.theme === 'trading' || config.theme === 'bloomberg' || config.theme === 'cyberpunk' || config.theme === 'glassmorphism' || config.theme === 'luxury' || config.theme === 'bold-typography';

  // Derived theme accents to support beautiful dark lab steel-glowing blue vs default violet
  const isBoldTypo = config.theme === 'bold-typography';
  const themeAccentText = isBoldTypo ? 'text-blue-500' : 'text-violet-500';
  const themeAccentBg = isBoldTypo ? 'bg-blue-600' : 'bg-violet-600';
  const themeAccentBgHover = isBoldTypo ? 'hover:bg-blue-500 hover:border-blue-500/50' : 'hover:bg-violet-500';
  const themeAccentBorder = isBoldTypo ? 'border-blue-500/20 focus:border-blue-500' : 'border-violet-500/20 focus:border-violet-500';
  const themeAccentRing = isBoldTypo ? 'focus:ring-blue-500' : 'focus:ring-violet-500';
  const themeAccentIcon = isBoldTypo ? 'text-blue-500' : 'text-violet-500';
  const themeAccentCheck = isBoldTypo ? 'text-blue-600 accent-blue-600' : 'text-violet-600 accent-violet-600';
  const themeProgressBg = isBoldTypo ? 'bg-zinc-800' : 'bg-violet-200';
  const themeProgressFill = isBoldTypo ? 'accent-blue-500' : 'accent-violet-600';

  return (
    <div 
      data-theme={isDarkBase ? 'dark' : 'light'}
      className={`min-h-screen md:h-screen ${outerBg} transition-all duration-300 flex flex-col md:flex-row font-sans relative antialiased overflow-x-hidden md:overflow-hidden`}
    >
      {/* BACKGROUND MATRIX DECORATION FOR BOLD TYPOGRAPHY LABORATORY STYLE */}
      {isBoldTypo && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 dot-grid opacity-100" />
          <div className="absolute inset-0 radial-glow opacity-100" />
        </div>
      )}

      {/* BACKGROUND PARTICLES CONTAINER (FOR BURSTS) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, x: p.x, y: p.y, scale: 1 }}
            animate={{ 
              opacity: 0, 
              y: p.y - 120 - Math.random() * 50, 
              x: p.x + (Math.random() * 60 - 30),
              scale: 0.1 
            }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="absolute rounded-full"
            style={{ 
              backgroundColor: p.color, 
              width: p.size, 
              height: p.size,
              boxShadow: `0 0 10px ${p.color}`,
            }}
          />
        ))}
      </div>

      {/* SIDEBAR ON LEFT - CONFIGURATION LAB PANEL */}
      <aside 
        className={`w-full md:w-[380px] shrink-0 border-r ${
          isDarkBase ? 'bg-zinc-950/90 border-zinc-800' : 'bg-slate-50/95 border-slate-200'
        } flex flex-col md:h-screen max-h-[70vh] md:max-h-none overflow-y-auto style-scrollbar z-30 relative`}
      >
        <div className={`p-6 border-b ${isDarkBase ? 'border-zinc-800 text-zinc-100' : 'border-slate-200 text-slate-800'}`}>
          <div className="flex items-center gap-2 mb-1">
            <Cpu className={`w-6 h-6 ${themeAccentIcon} animate-pulse`} />
            <h1 className="font-bold text-lg tracking-tight">Counter Laboratory</h1>
          </div>
          <p className="text-xs opacity-70">Synthesize premium high-fidelity number animations and micro-interactions.</p>
        </div>

        {/* COMPACT TRIGGER CONTROLLERS */}
        <div className={`p-5 border-b ${isDarkBase ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-100/50 border-slate-200'} space-y-4`}>
          <div className="flex justify-between items-center">
            <span className={`text-xs font-semibold uppercase tracking-wider ${isDarkBase ? 'text-zinc-400' : 'text-slate-500'}`}>
              Runtime Generator
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setIsTicking(!isTicking)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  isTicking 
                    ? 'bg-amber-500 text-black shadow-md hover:bg-amber-400' 
                    : `${themeAccentBg} text-white shadow-md ${themeAccentBgHover}`
                }`}
              >
                {isTicking ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isTicking ? 'Pause Auto' : 'Auto Ticks'}
              </button>
            </div>
          </div>

          {/* Value modifiers buttons */}
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 10, 100].map(amt => (
              <button
                key={`inc-${amt}`}
                onClick={() => incrementValue(amt)}
                className={`py-1.5 rounded-md text-xs font-bold hover:scale-105 active:scale-95 transition-all text-center ${
                  isDarkBase ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200' : 'bg-white hover:bg-zinc-100 text-slate-800 border-slate-200 border'
                }`}
              >
                +{amt}
              </button>
            ))}
            <button
              onClick={setRandomValue}
              className={`py-1.5 rounded-md text-xs font-bold flex items-center justify-center gap-1 hover:scale-105 active:scale-95 transition-all ${
                isDarkBase ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200' : 'bg-white hover:bg-zinc-100 text-slate-800 border-slate-200 border'
              }`}
              title="Set Random Value"
            >
              <Dices className="w-3.5 h-3.5" />
              RND
            </button>
            
            {[-1, -10, -100].map(amt => (
              <button
                key={`dec-${amt}`}
                onClick={() => incrementValue(amt)}
                className={`py-1.5 rounded-md text-xs font-bold hover:scale-105 active:scale-95 transition-all text-center ${
                  isDarkBase ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200' : 'bg-white hover:bg-zinc-100 text-slate-800 border-slate-200 border'
                }`}
              >
                {amt}
              </button>
            ))}
            
            {/* Decimals toggler */}
            <button
              onClick={() => {
                const toggled = Number.isInteger(currentValue) 
                  ? parseFloat((currentValue + 0.35).toFixed(2))
                  : Math.floor(currentValue);
                handleValueChange(toggled);
              }}
              className={`py-1.5 rounded-md text-xs font-bold transition-all text-center ${
                isDarkBase ? 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200' : 'bg-white hover:bg-zinc-100 text-slate-800 border-slate-200 border'
              }`}
              title="Toggle floats"
            >
              .{Number.isInteger(currentValue) ? '00' : 'xx'}
            </button>
          </div>

          {/* Quick value typing panel */}
          <div className="flex gap-2">
            <input
              type="text"
              value={customValText}
              onChange={(e) => setCustomValText(e.target.value)}
              placeholder="e.g. 1540.25"
              className={`w-full text-xs px-3 py-2 rounded-lg outline-none font-mono ${
                isDarkBase 
                  ? 'bg-zinc-950 border-zinc-800 text-white focus:border-blue-500' 
                  : `bg-white border-slate-200 text-slate-800 ${themeAccentBorder} border-2`
              }`}
            />
            <button
              onClick={() => {
                const parsed = parseFloat(customValText);
                if (!isNaN(parsed)) handleValueChange(parsed);
              }}
              className={`${themeAccentBg} ${themeAccentBgHover} text-white text-xs px-3 py-2 rounded-lg font-bold`}
            >
              Set
            </button>
          </div>

          {isTicking && (
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] uppercase tracking-wider font-semibold opacity-60">
                <span>Speed Motor Interval</span>
                <span>{tickInterval}s</span>
              </div>
              <input 
                type="range"
                min="0.4"
                max="5"
                step="0.1"
                value={tickInterval}
                onChange={(e) => setTickInterval(parseFloat(e.target.value))}
                className={`w-full h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
              />
            </div>
          )}
        </div>

        {/* 3. SIDEBAR CUSTOMIZER ACCORDION CONTROLS */}
        <div className={`p-4 space-y-3 flex-1 ${isDarkBase ? 'text-zinc-200' : 'text-slate-700'}`}>
          
          {/* PANEL A: MOTIONS PRESETS */}
          <div className={`rounded-xl border ${isDarkBase ? 'border-zinc-800 bg-zinc-900/40' : 'border-slate-200 bg-white shadow-sm'}`}>
            <button 
              onClick={() => togglePanel('presets')}
              className="w-full flex justify-between items-center p-3.5 text-xs font-bold uppercase tracking-wide opacity-90 hover:opacity-100"
            >
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Curated Presets
              </span>
              {openPanels.presets ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {openPanels.presets && (
              <div className="p-3.5 pt-0 border-t border-inherit space-y-3">
                <p className="text-[11px] opacity-70">Curated motion systems styled after premium brands and behaviors.</p>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(MOTION_PRESETS).map(([key, data]) => (
                    <button
                      key={key}
                      onClick={() => handlePresetChange(key)}
                      className={`text-[11px] px-2.5 py-2 rounded-lg font-semibold text-left border transition-all ${
                        isDarkBase 
                          ? 'border-zinc-800 hover:border-zinc-600 bg-zinc-950/40' 
                          : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                      }`}
                    >
                      {data.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* PANEL B: STYLE & THEMES */}
          <div className={`rounded-xl border ${isDarkBase ? 'border-zinc-800 bg-zinc-900/40' : 'border-slate-200 bg-white shadow-sm'}`}>
            <button 
              onClick={() => togglePanel('styling')}
              className="w-full flex justify-between items-center p-3.5 text-xs font-bold uppercase tracking-wide opacity-90 hover:opacity-100"
            >
              <span className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-indigo-500" />
                Themes & Palette
              </span>
              {openPanels.styling ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {openPanels.styling && (
              <div className="p-3.5 pt-0 border-t border-inherit space-y-3.5">
                <div className="grid grid-cols-2 gap-1.5">
                  {Object.keys(THEME_MAP).map(t => (
                    <button
                      key={t}
                      onClick={() => setConfig(prev => ({ ...prev, theme: t as VisualTheme }))}
                      className={`text-[11px] py-1.5 px-2 rounded font-bold capitalize text-center border-2 transition-all ${
                        config.theme === t 
                          ? `${isBoldTypo ? 'border-blue-600' : 'border-violet-600'} ${isBoldTypo ? 'bg-blue-50/10' : 'bg-violet-50/10'}` 
                          : 'border-transparent bg-neutral-500/10 hover:bg-neutral-500/20'
                      }`}
                    >
                      {t.replace('-', ' ')}
                    </button>
                  ))}
                </div>

                <div className="border-t border-dashed border-inherit pt-3.5 space-y-3">
                  <span className="text-[10px] font-bold uppercase opacity-60">Custom Aesthetics Offset</span>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px]">Bg Opacity</span>
                      <input 
                        type="range" min="10" max="100" value={config.appearance.bgOpacity}
                        onChange={(e) => setConfig(prev => ({ ...prev, appearance: { ...prev.appearance, bgOpacity: parseInt(e.target.value) } }))}
                        className={`w-24 h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px]">Border Radius</span>
                      <input 
                        type="range" min="0" max="48" value={config.appearance.borderRadius}
                        onChange={(e) => setConfig(prev => ({ ...prev, appearance: { ...prev.appearance, borderRadius: parseInt(e.target.value) } }))}
                        className={`w-24 h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px]">Border Width</span>
                      <input 
                        type="range" min="0" max="6" value={config.appearance.borderWidth}
                        onChange={(e) => setConfig(prev => ({ ...prev, appearance: { ...prev.appearance, borderWidth: parseInt(e.target.value) } }))}
                        className={`w-24 h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* PANEL C: DYNAMIC ENGINE PHYSICS */}
          <div className={`rounded-xl border ${isDarkBase ? 'border-zinc-800 bg-zinc-900/40' : 'border-slate-200 bg-white shadow-sm'}`}>
            <button 
              onClick={() => togglePanel('physics')}
              className="w-full flex justify-between items-center p-3.5 text-xs font-bold uppercase tracking-wide opacity-90 hover:opacity-100"
            >
              <span className="flex items-center gap-1.5">
                <Sliders className={`w-4 h-4 ${themeAccentIcon}`} />
                Spring Physics Dial
              </span>
              {openPanels.physics ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {openPanels.physics && (
              <div className="p-3.5 pt-0 border-t border-inherit space-y-3.5">
                <div className="space-y-3">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold block text-left">Spring Stiffness</span>
                    <span className={`font-mono text-xs ${themeAccentText}`}>{config.spring.stiffness}</span>
                  </div>
                  <input
                    type="range" min="10" max="600" step="5" value={config.spring.stiffness}
                    onChange={(e) => setConfig(prev => ({ ...prev, spring: { ...prev.spring, stiffness: parseInt(e.target.value) } }))}
                    className={`w-full h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold block text-left">Spring Damping</span>
                    <span className={`font-mono text-xs ${themeAccentText}`}>{config.spring.damping}</span>
                  </div>
                  <input
                    type="range" min="2" max="60" step="1" value={config.spring.damping}
                    onChange={(e) => setConfig(prev => ({ ...prev, spring: { ...prev.spring, damping: parseInt(e.target.value) } }))}
                    className={`w-full h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold block text-left">Kinetic Mass</span>
                    <span className={`font-mono text-xs ${themeAccentText}`}>{config.spring.mass}</span>
                  </div>
                  <input
                    type="range" min="0.1" max="4" step="0.1" value={config.spring.mass}
                    onChange={(e) => setConfig(prev => ({ ...prev, spring: { ...prev.spring, mass: parseFloat(e.target.value) } }))}
                    className={`w-full h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1">
                    <span className="text-[11px] block">Duration (s)</span>
                    <input
                      type="number" step="0.1" value={config.duration}
                      onChange={(e) => setConfig(prev => ({ ...prev, duration: parseFloat(e.target.value) }))}
                      className={`w-full text-xs px-2 py-1 rounded border outline-none ${isDarkBase ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-white border-slate-200 text-slate-800'}`}
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[11px] block text-left">Delay (s)</span>
                    <input
                      type="number" step="0.1" value={config.delay}
                      onChange={(e) => setConfig(prev => ({ ...prev, delay: parseFloat(e.target.value) }))}
                      className={`w-full text-xs px-2 py-1 rounded border outline-none ${isDarkBase ? 'bg-zinc-800 border-zinc-700 text-white' : 'bg-white border-slate-200 text-slate-800'}`}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* PANEL D: TYPOGRAPHY PLAYGROUND */}
          <div className={`rounded-xl border ${isDarkBase ? 'border-zinc-800 bg-zinc-900/40' : 'border-slate-200 bg-white shadow-sm'}`}>
            <button 
              onClick={() => togglePanel('typography')}
              className="w-full flex justify-between items-center p-3.5 text-xs font-bold uppercase tracking-wide opacity-90 hover:opacity-100"
            >
              <span className="flex items-center gap-1.5">
                <Type className="w-4 h-4 text-teal-500" />
                Typography Playground
              </span>
              {openPanels.typography ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {openPanels.typography && (
              <div className="p-3.5 pt-0 border-t border-inherit space-y-3.5">
                <div className="space-y-2">
                  <span className="text-[11px] font-bold block text-left">Font Family</span>
                  <select
                    value={config.typography.fontFamily}
                    onChange={(e) => setConfig(prev => ({ ...prev, typography: { ...prev.typography, fontFamily: e.target.value } }))}
                    className={`w-full text-xs p-2 rounded border focus:ring-1 ${themeAccentRing} bg-inherit ${isDarkBase ? 'border-zinc-700 text-zinc-100 bg-[#080808]' : 'border-slate-200 text-slate-800'}`}
                  >
                    {FONTS.map(font => (
                      <option key={font.name} value={font.value} style={{ fontFamily: font.value }}>
                        {font.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold block text-left">Font Size ({config.typography.fontSize}px)</span>
                  </div>
                  <input
                    type="range" min="16" max="140" step="2" value={config.typography.fontSize}
                    onChange={(e) => setConfig(prev => ({ ...prev, typography: { ...prev.typography, fontSize: parseInt(e.target.value) } }))}
                    className={`w-full h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold block text-left">Letter Spacing</span>
                    <span className={`font-mono text-xs ${themeAccentText}`}>{config.typography.letterSpacing}px</span>
                  </div>
                  <input
                    type="range" min="-8" max="12" step="1" value={config.typography.letterSpacing}
                    onChange={(e) => setConfig(prev => ({ ...prev, typography: { ...prev.typography, letterSpacing: parseInt(e.target.value) } }))}
                    className={`w-full h-1 ${themeProgressBg} ${themeProgressFill} rounded-lg cursor-pointer`}
                  />
                </div>

                <div className="flex gap-4 items-center pt-1 border-t border-dashed border-inherit pt-3">
                  <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                    <input 
                      type="checkbox" checked={config.typography.monospace}
                      onChange={(e) => setConfig(prev => ({ ...prev, typography: { ...prev.typography, monospace: e.target.checked } }))}
                      className={`rounded ${themeAccentCheck}`}
                    />
                    <span>Monospace</span>
                  </label>
                  
                  <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                    <input 
                      type="checkbox" checked={config.typography.tabularNums}
                      onChange={(e) => setConfig(prev => ({ ...prev, typography: { ...prev.typography, tabularNums: e.target.checked } }))}
                      className={`rounded ${themeAccentCheck}`}
                    />
                    <span>Tabular Nums</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                    <input 
                      type="checkbox" checked={config.typography.textShadow}
                      onChange={(e) => setConfig(prev => ({ ...prev, typography: { ...prev.typography, textShadow: e.target.checked } }))}
                      className={`rounded ${themeAccentCheck}`}
                    />
                    <span>3D Shadow</span>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* PANEL E: TRANSITION RULES & CONFIGS */}
          <div className={`rounded-xl border ${isDarkBase ? 'border-zinc-800 bg-zinc-900/40' : 'border-slate-200 bg-white shadow-sm'}`}>
            <button 
              onClick={() => togglePanel('rules')}
              className="w-full flex justify-between items-center p-3.5 text-xs font-bold uppercase tracking-wide opacity-90 hover:opacity-100"
            >
              <span className="flex items-center gap-1.5">
                <Settings className="w-4 h-4 text-emerald-500" />
                Calculators Rules
              </span>
              {openPanels.rules ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {openPanels.rules && (
              <div className="p-3.5 pt-0 border-t border-inherit space-y-3">
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                    <input 
                      type="checkbox" checked={config.digitByDigit}
                      onChange={(e) => setConfig(prev => ({ ...prev, digitByDigit: e.target.checked }))}
                      className={`rounded ${themeAccentCheck}`}
                    />
                    <span>Digit-by-Digit Animation</span>
                  </label>
                  <p className="text-[10px] opacity-60 ml-5">Animate characters separate from each other for top execution curves.</p>
                </div>

                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                    <input 
                      type="checkbox" checked={config.stagger}
                      onChange={(e) => setConfig(prev => ({ ...prev, stagger: e.target.checked }))}
                      className={`rounded ${themeAccentCheck}`}
                    />
                    <span>Stagger Delayed Rolls</span>
                  </label>
                </div>

                <div className="space-y-1.5 border-t border-dashed border-inherit pt-3">
                  <span className="text-[10px] font-bold uppercase block opacity-60 mb-2">Delta Pop Badges</span>
                  
                  <label className="flex items-center gap-2 cursor-pointer text-[11px] mb-2">
                    <input 
                      type="checkbox" checked={config.showDelta}
                      onChange={(e) => setConfig(prev => ({ ...prev, showDelta: e.target.checked }))}
                      className={`rounded ${themeAccentCheck}`}
                    />
                    <span>Enable Floating Deltas</span>
                  </label>

                  {config.showDelta && (
                    <div className="space-y-1 ml-5">
                      <span className="text-[10px] block opacity-70">Delta Animation Style</span>
                      <select
                        value={config.deltaAnimation}
                        onChange={(e) => setConfig(prev => ({ ...prev, deltaAnimation: e.target.value as DeltaAnimation }))}
                        className={`w-full text-xs p-1.5 rounded border bg-inherit ${isDarkBase ? 'border-zinc-700 text-zinc-100 bg-zinc-900' : 'border-slate-200 text-slate-800'}`}
                      >
                        {['slide-up', 'slide-down', 'fade', 'pop', 'scale', 'bounce', 'fly-in', 'glow', 'pulse'].map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* PANEL F: EXTRA EFFECTS LIBRARY */}
          <div className={`rounded-xl border ${isDarkBase ? 'border-zinc-800 bg-zinc-900/40' : 'border-slate-200 bg-white shadow-sm'}`}>
            <button 
              onClick={() => togglePanel('effects')}
              className="w-full flex justify-between items-center p-3.5 text-xs font-bold uppercase tracking-wide opacity-90 hover:opacity-100"
            >
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-orange-500" />
                Interactions & Effects
              </span>
              {openPanels.effects ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {openPanels.effects && (
              <div className="p-3.5 pt-0 border-t border-inherit grid grid-cols-2 gap-x-2 gap-y-3">
                <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                  <input 
                    type="checkbox" checked={config.effects.glow}
                    onChange={(e) => setConfig(prev => ({ ...prev, effects: { ...prev.effects, glow: e.target.checked } }))}
                    className={`rounded ${themeAccentCheck}`}
                  />
                  <span>Soft Glow</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                  <input 
                    type="checkbox" checked={config.effects.neon}
                    onChange={(e) => setConfig(prev => ({ ...prev, effects: { ...prev.effects, neon: e.target.checked } }))}
                    className={`rounded ${themeAccentCheck}`}
                  />
                  <span>Neon Outer</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                  <input 
                    type="checkbox" checked={config.effects.pulse}
                    onChange={(e) => setConfig(prev => ({ ...prev, effects: { ...prev.effects, pulse: e.target.checked } }))}
                    className={`rounded ${themeAccentCheck}`}
                  />
                  <span>Scale Pulse</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                  <input 
                    type="checkbox" checked={config.effects.floating}
                    onChange={(e) => setConfig(prev => ({ ...prev, effects: { ...prev.effects, floating: e.target.checked } }))}
                    className={`rounded ${themeAccentCheck}`}
                  />
                  <span>Floater Ring</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                  <input 
                    type="checkbox" checked={config.effects.shineSweep}
                    onChange={(e) => setConfig(prev => ({ ...prev, effects: { ...prev.effects, shineSweep: e.target.checked } }))}
                    className={`rounded ${themeAccentCheck}`}
                  />
                  <span>Shine Sweep</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-[11px]">
                  <input 
                    type="checkbox" checked={config.effects.particleBurst}
                    onChange={(e) => setConfig(prev => ({ ...prev, effects: { ...prev.effects, particleBurst: e.target.checked } }))}
                    className={`rounded ${themeAccentCheck}`}
                  />
                  <span>Particle Rain</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-[11px] col-span-2">
                  <input 
                    type="checkbox" checked={config.effects.glassReflection}
                    onChange={(e) => setConfig(prev => ({ ...prev, effects: { ...prev.effects, glassReflection: e.target.checked } }))}
                    className={`rounded ${themeAccentCheck}`}
                  />
                  <span>Glass Bottom reflection</span>
                </label>
              </div>
            )}
          </div>

        </div>
      </aside>

      {/* MAIN VIEWPORT - SHOWCASING INTERACTIVE AREAS */}
      <main className="flex-1 flex flex-col min-h-0 container mx-auto p-4 md:p-8 relative">
        
        {/* UPPER NAVIGATION BAR: SHOWCASE MODE TABS */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 z-20">
          <div className="space-y-1">
            <h2 className={`font-bold text-xl tracking-tight ${isDarkBase ? 'text-white' : 'text-slate-800'}`}>
              Animation Laboratory Workspace
            </h2>
            <p className={`text-xs ${isDarkBase ? 'text-zinc-400' : 'text-slate-500'}`}>
              Current Value: <span className="font-mono font-semibold">{currentValue}</span> 
              {prevValue !== currentValue && (
                <span className="ml-2 font-mono text-[11px]">
                  (Delta: {currentValue - prevValue >= 0 ? '+' : ''}{(currentValue - prevValue).toFixed(2)})
                </span>
              )}
            </p>
          </div>

          <div className={`p-1 flex rounded-xl border ${isDarkBase ? 'bg-zinc-900 border-zinc-800' : 'bg-slate-100 border-slate-200'}`}>
            <button
              onClick={() => setLayout('single')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                activeLayout === 'single'
                  ? `${themeAccentBg} text-white shadow-sm`
                  : 'text-zinc-500 hover:text-inherit'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              Spotlight
            </button>
            <button
              onClick={() => setLayout('grid')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                activeLayout === 'grid'
                  ? `${themeAccentBg} text-white shadow-sm`
                  : 'text-zinc-500 hover:text-inherit'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Compare Styles
            </button>
            <button
              onClick={() => setLayout('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all ${
                activeLayout === 'dashboard'
                  ? `${themeAccentBg} text-white shadow-sm`
                  : 'text-zinc-500 hover:text-inherit'
              }`}
            >
              <Layout className="w-3.5 h-3.5" />
              KPI widgets
            </button>
            <button
              onClick={() => setLayout('trading-view')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all relative ${
                activeLayout === 'trading-view'
                  ? `${themeAccentBg} text-white shadow-sm`
                  : 'text-zinc-500 hover:text-inherit'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              Ticker Grid
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </button>
          </div>
        </header>

        {/* COMPREHENSIVE VIEWPORT DISPATCHER */}
        <section className="flex-1 flex flex-col min-h-0 z-10 relative">
          
          {/* LAYOUT OPTION A: SPOTLIGHT SINGLE COUNTER AREA */}
          {activeLayout === 'single' && (
            <div className="flex-1 flex flex-col justify-center items-center py-6 md:py-12">
              <div 
                ref={containerRef}
                onMouseMove={handleMouseMove}
                className="w-full max-w-4xl relative group"
              >
                {/* Visual Style Selection Row for Quick Clicks */}
                <div className="flex flex-wrap justify-center gap-1.5 mb-6">
                  {(Object.keys(STYLE_DETAILS) as CounterStyle[]).map((styleOption) => (
                    <button
                      key={styleOption}
                      onClick={() => setConfig(prev => ({ ...prev, style: styleOption }))}
                      className={`text-[11px] px-3 py-1.5 rounded-lg border font-bold transition-all shadow-sm ${
                        config.style === styleOption
                          ? `${isBoldTypo ? 'bg-blue-600 border-blue-500 shadow-md shadow-blue-500/10' : 'bg-violet-600 border-violet-600'} text-white scale-105`
                          : isDarkBase
                            ? 'border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:bg-zinc-800/80 hover:border-zinc-700'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300'
                      }`}
                    >
                      {STYLE_DETAILS[styleOption].title}
                    </button>
                  ))}
                </div>

                {/* Subtitle explanation banner */}
                <div className={`p-4 rounded-xl border text-center text-xs mb-8 ${
                  isDarkBase ? 'bg-zinc-950/60 border-zinc-800/80 text-zinc-300' : 'bg-white border-slate-200 shadow-sm text-slate-500'
                }`}>
                  <span className={`font-bold ${themeAccentText} text-left block sm:inline mr-2 uppercase tracking-wider text-[10px]`}>
                    Style Dynamic:
                  </span>
                  {STYLE_DETAILS[config.style].desc}
                </div>

                {/* Main Render Card Container */}
                <motion.div
                  className={`relative min-h-[240px] md:min-h-[280px] overflow-hidden p-8 md:p-16 flex flex-col justify-center items-center border ${activeTheme.cardBg} ${activeTheme.border} ${activeTheme.shadow}`}
                  style={{
                    borderRadius: `${config.appearance.borderRadius}px`,
                    borderWidth: `${config.appearance.borderWidth}px`,
                    ...(config.customBorderColor ? { borderColor: config.customBorderColor } : {}),
                  }}
                  animate={config.effects.pulse && prevValue !== currentValue ? {
                    scale: [1, 1.03, 0.99, 1],
                  } : {}}
                  transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                >
                  {/* Sweep shimmer overlay */}
                  {config.effects.shineSweep && (
                    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none rounded-[inherit]">
                      <motion.div
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                        className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 absolute"
                      />
                    </div>
                  )}

                  {/* Periodic floating indicator */}
                  {config.effects.floating && (
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-[inherit] border border-violet-500/10 pointer-events-none"
                    />
                  )}

                  {/* Inner dynamic soft glow */}
                  {config.effects.glow && (
                    <div 
                      className="absolute -inset-2 blur-2xl rounded-[inherit] pointer-events-none opacity-40 transition-all duration-300"
                      style={{ backgroundColor: activeTheme.glowColor }}
                    />
                  )}

                  {/* Delta Overlay Badge */}
                  <DeltaBadge 
                    value={currentValue} 
                    prevValue={prevValue} 
                    animation={config.deltaAnimation} 
                    show={config.showDelta} 
                  />

                  {/* Primary counter box */}
                  <CounterRenderer 
                    value={currentValue} 
                    prevValue={prevValue} 
                    config={config} 
                  />

                  {/* Translucent floor reflection */}
                  {config.effects.glassReflection && (
                    <div className="relative mt-8 select-none pointer-events-none opacity-20 -scale-y-100 flex items-center justify-center filter blur-[2px] transition-all">
                      <CounterRenderer 
                        value={currentValue} 
                        prevValue={prevValue} 
                        config={{ 
                          ...config, 
                          effects: { ...config.effects, glow: false, neon: false, shineSweep: false } 
                        }} 
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${outerBg} to-transparent z-10`} />
                    </div>
                  )}
                </motion.div>
                
                {/* Micro instructions hint */}
                <div className="flex items-center gap-1.5 justify-center mt-4">
                  <Info className={`w-3.5 h-3.5 ${themeAccentIcon}`} />
                  <p className={`text-[11px] opacity-65 ${isDarkBase ? 'text-zinc-400' : 'text-slate-500'}`}>
                    Toggle presets in the sidebar to review luxury vs mechanical gear spring responses instantly.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* LAYOUT OPTION B: COMPARATIVE STYLE MATRIX */}
          {activeLayout === 'grid' && (
            <div className="flex-1 overflow-y-auto style-scrollbar py-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-8">
                {(Object.keys(STYLE_DETAILS) as CounterStyle[]).map((styleOption) => (
                  <motion.div
                    key={styleOption}
                    className={`p-6 flex flex-col justify-between rounded-xl border relative overflow-hidden transition-all duration-200 ${
                      activeTheme.cardBg
                    } ${
                      config.style === styleOption 
                        ? (isBoldTypo ? 'outline-2 outline-offset-2 outline-blue-500 border-blue-500/40 shadow-md shadow-blue-500/10' : 'outline-2 outline-offset-2 outline-violet-500 border-violet-500/40 shadow-md') 
                        : activeTheme.border
                    }`}
                    whileHover={{ y: -4, scale: 1.01 }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className={`text-[10px] font-bold tracking-widest uppercase ${activeTheme.labelColor}`}>
                          Animation Form
                        </span>
                        <h4 className={`text-sm font-bold tracking-tight ${isDarkBase ? 'text-white' : 'text-slate-800'}`}>
                          {STYLE_DETAILS[styleOption].title}
                        </h4>
                      </div>
                      <button
                        onClick={() => setConfig(prev => ({ ...prev, style: styleOption }))}
                        className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                          config.style === styleOption ? `${themeAccentBg} text-white` : 'bg-neutral-500/10 opacity-70 hover:opacity-100'
                        }`}
                      >
                        SET SPOT
                      </button>
                    </div>

                    <div className="h-36 flex items-center justify-center relative overflow-hidden bg-neutral-500/5 rounded-lg py-5 border border-inherit">
                      {/* Nested Micro Delta support */}
                      <DeltaBadge 
                        value={currentValue} 
                        prevValue={prevValue} 
                        animation={config.deltaAnimation} 
                        show={config.showDelta} 
                      />

                      <CounterRenderer
                        value={currentValue}
                        prevValue={prevValue}
                        config={{
                          ...config,
                          style: styleOption,
                          typography: {
                            ...config.typography,
                            fontSize: Math.min(config.typography.fontSize, 34),
                          }
                        }}
                      />
                    </div>
                    
                    <p className="text-[10px] opacity-70 mt-3 line-clamp-2 h-7">
                      {STYLE_DETAILS[styleOption].desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* LAYOUT OPTION C: EXECUTIVE KPI metric cards */}
          {activeLayout === 'dashboard' && (
            <div className="flex-1 flex flex-col justify-start py-4">
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-inherit">
                <div>
                  <h3 className={`text-base font-bold ${isDarkBase ? 'text-zinc-100' : 'text-slate-800'}`}>
                    SaaS Executive Metrics
                  </h3>
                  <p className={`text-[11px] ${isDarkBase ? 'text-zinc-500' : 'text-slate-400'}`}>
                    Click "Set Random Value" or "Auto Ticks" to watch components sync simultaneously.
                  </p>
                </div>
                <button
                  onClick={setRandomValue}
                  className={`${themeAccentBg} ${themeAccentBgHover} font-bold text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-sm`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Randomize Matrix
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {mockKPIs.map((kpi, idx) => {
                  // Route different counter styles per card to showcase versatility
                  const cardStyles: CounterStyle[] = ['odometer', 'scale', 'liquid', 'slide-up'];
                  const stylesMap = cardStyles[idx % cardStyles.length];
                  const isUp = kpi.value >= kpi.prev;

                  return (
                    <motion.div
                      key={kpi.title}
                      className={`p-5 rounded-xl border flex flex-col justify-between h-44 relative ${activeTheme.cardBg} ${activeTheme.border}`}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="flex justify-between items-start">
                        <div className="space-y-0.5">
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${activeTheme.labelColor}`}>
                            {kpi.title}
                          </span>
                          <p className="text-[10px] opacity-60">{kpi.desc}</p>
                        </div>
                        <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                          isUp ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'
                        }`}>
                          {stylesMap.toUpperCase()}
                        </span>
                      </div>

                      <div className="my-3 flex items-baseline gap-1 relative overflow-hidden">
                        {kpi.suffix === '$' && <span className="text-xl font-bold opacity-75">$</span>}
                        <CounterRenderer
                          value={kpi.value}
                          prevValue={kpi.prev}
                          config={{
                            ...config,
                            style: stylesMap,
                            typography: {
                              ...config.typography,
                              fontSize: 28,
                              fontWeight: '700',
                            }
                          }}
                        />
                        {kpi.suffix && kpi.suffix !== '$' && <span className="text-sm font-bold opacity-70">{kpi.suffix}</span>}
                      </div>

                      <div className="flex justify-between items-center text-[10px] pt-3 border-t border-inherit">
                        <span className="opacity-60">Delta Transition</span>
                        <span className={`font-semibold font-mono ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                          {isUp ? 'UP +' : 'DOWN '}{(kpi.value - kpi.prev).toFixed(1)}%
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Spark Chart Graphic Mock panel */}
              <div className={`mt-8 p-6 rounded-xl border-2 border-dashed ${isDarkBase ? 'border-zinc-800 bg-zinc-900/10' : 'border-slate-200 bg-slate-50'} flex flex-col justify-center items-center py-8 text-center`}>
                <Activity className={`w-8 h-8 ${themeAccentIcon} mb-2 animate-pulse`} />
                <h4 className={`text-sm font-bold ${isDarkBase ? 'text-zinc-200' : 'text-slate-800'}`}>
                  KPI Counter Engine Synced
                </h4>
                <p className="text-xs opacity-75 max-w-lg mt-1">
                  Each tile above processes value modifications independently with dedicated performance counters (Odometer, Liquid, Slide Up, Scale) to keep your dashboard clean and immersive.
                </p>
              </div>
            </div>
          )}

          {/* LAYOUT OPTION D: WALL-STREET FINANCIAL TRADING TICKER GRID */}
          {activeLayout === 'trading-view' && (
            <div className="flex-1 flex flex-col justify-start py-4">
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-inherit">
                <div>
                  <h3 className={`text-base font-bold ${isDarkBase ? 'text-zinc-100' : 'text-slate-800'}`}>
                    NYSE/NASDAQ Financial Terminal
                  </h3>
                  <p className={`text-[11px] ${isDarkBase ? 'text-zinc-500' : 'text-slate-400'}`}>
                    Simulates extreme high-frequency changes using ultra-snappy spring configurations.
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded-full bg-emerald-500/5">
                    Live Feed
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockTrading.map((trade) => {
                  const isUp = trade.value >= trade.prev;
                  return (
                    <div 
                      key={trade.pair}
                      className={`p-5 rounded-lg border border-l-4 shadow-sm flex items-center justify-between transition-all ${
                        activeTheme.cardBg
                      } ${
                        isUp 
                          ? 'border-l-emerald-500' 
                          : 'border-l-rose-500'
                      } ${
                        activeTheme.border
                      }`}
                    >
                      <div>
                        <span className={`text-[10px] font-bold block ${activeTheme.labelColor}`}>
                          Ticker Instrument
                        </span>
                        <h4 className={`text-sm font-extrabold ${isDarkBase ? 'text-zinc-200' : 'text-slate-900'}`}>{trade.pair}</h4>
                        <span className="text-[10px] opacity-55 mt-0.5 block font-mono">STATION KEY : USD</span>
                      </div>

                      <div className="flex flex-col items-end">
                        <div className="flex items-baseline gap-1 font-mono">
                          <span className={`text-sm font-bold opacity-50 ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                            {trade.symbol}
                          </span>
                          
                          {/* Force using financial-ticker ticker and ultra fast snappy springs */}
                          <CounterRenderer
                            value={trade.value}
                            prevValue={trade.prev}
                            config={{
                              ...config,
                              style: 'financial-ticker',
                              spring: { stiffness: 350, damping: 25, mass: 0.5, velocity: 0 },
                              duration: 0.25,
                              typography: {
                                ...config.typography,
                                fontSize: 24,
                                monospace: true,
                                tabularNums: true,
                              }
                            }}
                          />
                        </div>

                        {/* Percent indicator */}
                        <div className={`text-[10px] font-mono mt-1 ${isUp ? 'text-emerald-500' : 'text-rose-500'}`}>
                          {isUp ? 'UP +' : 'DOWN '}
                          {((trade.value - trade.prev) / trade.prev * 100).toFixed(3)}%
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Decorative terminal log board */}
              <div className="mt-6 p-4 rounded bg-black border border-zinc-800 font-mono text-[10px] text-zinc-400 space-y-1 select-none">
                <span className="text-amber-500 font-bold block mb-1">TERMINAL TELEMETRY INTERCEPT:</span>
                <p>&gt; Connection establish to real-time counter matrix ... SUCCESS</p>
                <div className="flex justify-between opacity-70">
                  <span>&gt; Syncing: SOL_USD, APPLE_INC, ETH_USD, BTC_USD</span>
                  <span className="text-emerald-500 animate-pulse">ONLINE - PORT 3000 STREAM LIVE</span>
                </div>
              </div>
            </div>
          )}

        </section>
      </main>
    </div>
  );
}

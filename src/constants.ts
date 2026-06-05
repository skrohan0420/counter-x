import { VisualTheme, SpringConfig, CounterConfig, CounterStyle } from './types';

export const FONTS = [
  { name: 'Inter Tight', value: '"Inter Tight", sans-serif', label: 'Inter Tight (Bold)' },
  { name: 'Inter', value: 'var(--font-sans)', label: 'Inter (Sans)' },
  { name: 'Space Grotesk', value: '"Space Grotesk", sans-serif', label: 'Space Grotesk (Tech)' },
  { name: 'JetBrains Mono', value: 'var(--font-mono)', label: 'JetBrains Mono (Mono)' },
  { name: 'Playfair Display', value: '"Playfair Display", serif', label: 'Playfair Display (Serif)' },
  { name: 'Outfit', value: '"Outfit", sans-serif', label: 'Outfit (Modern)' },
  { name: 'Bebas Neue', value: '"Bebas Neue", sans-serif', label: 'Bebas Neue (Display)' },
  { name: 'Courier New', value: 'monospace', label: 'Courier New (Retro)' },
];

export interface ThemeStyles {
  bg: string;
  text: string;
  accent: string;
  border: string;
  cardBg: string;
  glowColor: string;
  labelColor: string;
  shadow: string;
}

export const THEME_MAP: Record<VisualTheme, ThemeStyles> = {
  minimal: {
    bg: 'bg-white',
    text: 'text-zinc-950',
    accent: 'text-zinc-900 bg-zinc-100',
    border: 'border-zinc-200',
    cardBg: 'bg-zinc-50/50',
    glowColor: 'rgba(9, 9, 11, 0.1)',
    labelColor: 'text-zinc-500',
    shadow: 'shadow-[0_1px_2px_rgba(0,0,0,0.05)]',
  },
  'modern-saas': {
    bg: 'bg-slate-50',
    text: 'text-slate-900',
    accent: 'text-violet-600 bg-violet-50',
    border: 'border-slate-200',
    cardBg: 'bg-white',
    glowColor: 'rgba(124, 58, 237, 0.2)',
    labelColor: 'text-slate-500',
    shadow: 'shadow-[0_8px_30px_rgb(0,0,0,0.04)]',
  },
  apple: {
    bg: 'bg-zinc-100',
    text: 'text-zinc-900',
    accent: 'text-zinc-800 bg-white shadow-sm',
    border: 'border-zinc-200',
    cardBg: 'bg-zinc-50',
    glowColor: 'rgba(0, 0, 0, 0.05)',
    labelColor: 'text-zinc-500',
    shadow: 'shadow-[0_4px_20px_rgba(0,0,0,0.06)]',
  },
  stripe: {
    bg: 'bg-indigo-50/30',
    text: 'text-indigo-950',
    accent: 'text-indigo-600 bg-indigo-50',
    border: 'border-indigo-100',
    cardBg: 'bg-white',
    glowColor: 'rgba(99, 102, 241, 0.15)',
    labelColor: 'text-indigo-600/70',
    shadow: 'shadow-[0_10px_40px_-15px_rgba(50,50,93,0.12)]',
  },
  linear: {
    bg: 'bg-zinc-950',
    text: 'text-zinc-100',
    accent: 'text-orange-500 bg-orange-950/30',
    border: 'border-zinc-800',
    cardBg: 'bg-zinc-900/40',
    glowColor: 'rgba(249, 115, 22, 0.2)',
    labelColor: 'text-zinc-500',
    shadow: 'shadow-[0_4px_30px_rgba(0,0,0,0.5)]',
  },
  trading: {
    bg: 'bg-zinc-950',
    text: 'text-emerald-400',
    accent: 'text-emerald-500 bg-emerald-950/20',
    border: 'border-zinc-800/80',
    cardBg: 'bg-zinc-900/60',
    glowColor: 'rgba(16, 185, 129, 0.25)',
    labelColor: 'text-zinc-400',
    shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.05)]',
  },
  bloomberg: {
    bg: 'bg-black',
    text: 'text-amber-500',
    accent: 'text-amber-400 bg-zinc-900',
    border: 'border-zinc-900',
    cardBg: 'bg-zinc-950',
    glowColor: 'rgba(245, 158, 11, 0.3)',
    labelColor: 'text-zinc-500',
    shadow: 'shadow-none',
  },
  cyberpunk: {
    bg: 'bg-slate-950',
    text: 'text-fuchsia-500',
    accent: 'text-cyan-400 bg-cyan-950/40',
    border: 'border-fuchsia-500/40',
    cardBg: 'bg-zinc-950 border-2 border-fuchsia-500/20',
    glowColor: 'rgba(217, 70, 239, 0.4)',
    labelColor: 'text-yellow-400',
    shadow: 'shadow-[0_0_20px_rgba(217,70,239,0.25)]',
  },
  glassmorphism: {
    bg: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-950',
    text: 'text-white',
    accent: 'text-indigo-200 bg-white/10 backdrop-blur-md',
    border: 'border-white/20',
    cardBg: 'bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl',
    glowColor: 'rgba(255, 255, 255, 0.25)',
    labelColor: 'text-indigo-200/80',
    shadow: 'shadow-[0_8px_32px_0_rgba(31,38,135,0.37)]',
  },
  neumorphism: {
    bg: 'bg-[#e0e0e0]',
    text: 'text-[#333333]',
    accent: 'text-[#4e44e7] bg-[#e0e0e0]',
    border: 'border-transparent',
    cardBg: 'bg-[#e0e0e0]',
    glowColor: 'rgba(0,0,0,0.05)',
    labelColor: 'text-zinc-500',
    shadow: 'shadow-[12px_12px_24px_#bebebe,-12px_-12px_24px_#ffffff]',
  },
  luxury: {
    bg: 'bg-zinc-950',
    text: 'text-amber-100', // Gold tone
    accent: 'text-amber-400 bg-amber-950/20',
    border: 'border-amber-900/30',
    cardBg: 'bg-zinc-900/20 border border-amber-900/40',
    glowColor: 'rgba(217, 119, 6, 0.35)',
    labelColor: 'text-amber-200/50',
    shadow: 'shadow-[0_15px_50px_rgba(217,119,6,0.15)]',
  },
  'bold-typography': {
    bg: 'bg-[#030303]',
    text: 'text-[#EDEDED]',
    accent: 'text-blue-500 bg-blue-950/20 border-blue-500/20',
    border: 'border-[#1F1F1F]',
    cardBg: 'bg-[#080808]/90 border border-[#1F1F1F] shadow-[0_4px_30px_rgba(0,0,0,0.85)]',
    glowColor: 'rgba(37, 99, 235, 0.22)',
    labelColor: 'text-zinc-500 font-mono text-[9px] uppercase tracking-wider',
    shadow: 'shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),0_10px_35px_rgba(0,0,0,0.9)]',
  },
};

export interface MotionPreset {
  name: string;
  duration: number;
  spring: SpringConfig;
  easing: string;
}

export const MOTION_PRESETS: Record<string, MotionPreset> = {
  smooth: {
    name: 'Smooth & Elegant',
    duration: 0.8,
    spring: { stiffness: 90, damping: 20, mass: 1, velocity: 0 },
    easing: 'easeInOut',
  },
  snappy: {
    name: 'Snappy & Fast',
    duration: 0.3,
    spring: { stiffness: 240, damping: 16, mass: 0.8, velocity: 0 },
    easing: 'easeOut',
  },
  energetic: {
    name: 'Energetic Bounce',
    duration: 0.5,
    spring: { stiffness: 180, damping: 11, mass: 0.9, velocity: 0 },
    easing: 'backInOut',
  },
  premium: {
    name: 'Premium Lab',
    duration: 0.7,
    spring: { stiffness: 130, damping: 20, mass: 1, velocity: 0 },
    easing: 'circOut',
  },
  luxury: {
    name: 'Chrono Luxury',
    duration: 1.2,
    spring: { stiffness: 60, damping: 28, mass: 1.5, velocity: 0 },
    easing: 'anticipate',
  },
  mechanical: {
    name: 'Mechanical Gear',
    duration: 0.45,
    spring: { stiffness: 160, damping: 7, mass: 0.9, velocity: 0 },
    easing: 'easeInOut',
  },
  elastic: {
    name: 'Super Elastic',
    duration: 0.9,
    spring: { stiffness: 220, damping: 10, mass: 1.2, velocity: 0 },
    easing: 'backOut',
  },
  'trading-terminal': {
    name: 'Insta Ticker',
    duration: 0.2,
    spring: { stiffness: 350, damping: 25, mass: 0.5, velocity: 0 },
    easing: 'linear',
  },
  'apple-style': {
    name: 'Apple Soft',
    duration: 0.6,
    spring: { stiffness: 110, damping: 16, mass: 1, velocity: 0 },
    easing: 'easeOut',
  },
  'stripe-style': {
    name: 'Stripe Fluid',
    duration: 0.5,
    spring: { stiffness: 140, damping: 18, mass: 1, velocity: 0 },
    easing: 'easeInOut',
  },
};

export const STYLE_DETAILS: Record<CounterStyle, { title: string; desc: string }> = {
  odometer: {
    title: 'Odometer',
    desc: 'Individually rolling vertical digit wheels that shift sequentially, just like a high-end physical car odometer.',
  },
  'slide-up': {
    title: 'Slide Up',
    desc: 'Each digit or the entire number slides smoothly upwards, revealing the new value from the bottom edge.',
  },
  'slide-down': {
    title: 'Slide Down',
    desc: 'A seamless downward scrolling action where values glide downwards, creating a falling digit waterfall.',
  },
  'flip-clock': {
    title: 'Flip Clock',
    desc: 'Retro 3D card split-flapping animation, dividing each digit into top-and-bottom cards that collapse forward.',
  },
  fade: {
    title: 'Fade Cross',
    desc: 'Elegant opacity-blending transition where old values dissolve away as the new values gently emerge.',
  },
  scale: {
    title: 'Scale Pop',
    desc: 'A playful bubble-popping effect where changed figures scale down and expand back up with an spring overshoot.',
  },
  bounce: {
    title: 'Bounce Elastic',
    desc: 'Exciting elastic vertical bounce behavior where number components swell and oscillate as values update.',
  },
  'slot-machine': {
    title: 'Slot Machine',
    desc: 'High-speed spinning Reels repeating digit runs before snapping exactly on the target digit with a subtle recoil.',
  },
  mechanical: {
    title: 'Mechanical Dial',
    desc: 'Heavy mechanical dial look, complete with letterbox visual shadow overlays, industrial fonts, and robust gear timings.',
  },
  'digital-led': {
    title: '7-Segment LED',
    desc: 'Nostalgic digital clock display using custom SVG-drawn light bars that light up or turn off dynamically to draw each digit.',
  },
  'financial-ticker': {
    title: 'Financial Ticker',
    desc: 'Fast wall-street trading floor ticks, instantly blinking green on positive increases and red on negative decreases.',
  },
  'casino-reel': {
    title: 'Casino Reel blur',
    desc: 'Spinning fast with heavy linear motion-blur filters, coming to an elegant deceleration on the final figures.',
  },
  'elastic-spring': {
    title: 'Elastic Spring',
    desc: 'Pure physical engine spring animation with multiple wobble oscillations, responding dynamically to drag/pull actions.',
  },
  morphing: {
    title: 'Characters Fusion',
    desc: 'Organic shape blending character-by-character using high-performance visual-mask transitions.',
  },
  liquid: {
    title: 'Gooey Liquid',
    desc: 'Extraordinary organic goo-filter effect where numbers appear to melt, blend, and reshape together on change.',
  },
  'premium-kpi': {
    title: 'Premium KPI Widget',
    desc: 'Sleek executive dashboard block combining smooth tabular numbers, a dynamic micro-spark chart, and a pulse glow.',
  },
};

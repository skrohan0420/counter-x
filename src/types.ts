export type CounterStyle =
  | 'odometer'
  | 'slide-up'
  | 'slide-down'
  | 'flip-clock'
  | 'fade'
  | 'scale'
  | 'bounce'
  | 'slot-machine'
  | 'mechanical'
  | 'digital-led'
  | 'financial-ticker'
  | 'casino-reel'
  | 'elastic-spring'
  | 'morphing'
  | 'liquid'
  | 'premium-kpi';

export type VisualTheme =
  | 'minimal'
  | 'modern-saas'
  | 'apple'
  | 'stripe'
  | 'linear'
  | 'trading'
  | 'bloomberg'
  | 'cyberpunk'
  | 'glassmorphism'
  | 'neumorphism'
  | 'luxury'
  | 'bold-typography';

export type LayoutStyle = 'single' | 'grid' | 'dashboard' | 'trading-view' | 'analytics';

export type DeltaAnimation = 'slide-up' | 'slide-down' | 'fade' | 'pop' | 'scale' | 'bounce' | 'fly-in' | 'glow' | 'pulse';

export interface SpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
  velocity: number;
}

export interface TypographyConfig {
  fontFamily: string;
  fontSize: number; // in px
  fontWeight: string;
  letterSpacing: number; // in px
  lineHeight: number;
  textShadow: boolean;
  monospace: boolean;
  tabularNums: boolean;
}

export interface AppearanceConfig {
  bgOpacity: number;
  borderRadius: number;
  borderWidth: number;
  shadowIntensity: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'neon';
  blurAmount: number;
  paddingY: number;
  paddingX: number;
}

export interface EffectsConfig {
  glow: boolean;
  neon: boolean;
  pulse: boolean;
  floating: boolean;
  magneticStyle: boolean;
  shineSweep: boolean;
  particleBurst: boolean;
  glassReflection: boolean;
  motionBlur: boolean;
}

export interface CounterConfig {
  style: CounterStyle;
  theme: VisualTheme;
  layout: LayoutStyle;
  duration: number; // in seconds
  delay: number; // in seconds
  easing: string; // CSS or Framer motion easing
  spring: SpringConfig;
  direction: 'up' | 'down' | 'auto';
  loop: boolean;
  reverse: boolean;
  stagger: boolean;
  digitByDigit: boolean;
  continuousRolling: boolean;
  infiniteReel: boolean;
  snapMode: 'snap' | 'smooth';
  
  // Custom Typography
  typography: TypographyConfig;
  
  // Visual Styles
  appearance: AppearanceConfig;
  
  // Custom Colors (Overriding theme default if edited)
  customBgColor: string;
  customTextColor: string;
  customAccentColor: string;
  customBorderColor: string;

  // Delta configuration
  deltaAnimation: DeltaAnimation;
  showDelta: boolean;

  // Effects
  effects: EffectsConfig;
}

export const INITIAL_CONFIG: CounterConfig = {
  style: 'odometer',
  theme: 'bold-typography',
  layout: 'single',
  duration: 0.6,
  delay: 0,
  easing: 'easeInOut',
  spring: {
    stiffness: 155,
    damping: 15,
    mass: 0.9,
    velocity: 0,
  },
  direction: 'auto',
  loop: false,
  reverse: false,
  stagger: true,
  digitByDigit: true,
  continuousRolling: true,
  infiniteReel: false,
  snapMode: 'smooth',
  
  typography: {
    fontFamily: '"Inter Tight", sans-serif',
    fontSize: 72,
    fontWeight: '800',
    letterSpacing: -2,
    lineHeight: 1.1,
    textShadow: true,
    monospace: true,
    tabularNums: true,
  },
  
  appearance: {
    bgOpacity: 100,
    borderRadius: 16,
    borderWidth: 1,
    shadowIntensity: 'md',
    blurAmount: 0,
    paddingY: 32,
    paddingX: 48,
  },
  
  customBgColor: '',
  customTextColor: '',
  customAccentColor: '',
  customBorderColor: '',

  deltaAnimation: 'slide-up',
  showDelta: true,

  effects: {
    glow: false,
    neon: false,
    pulse: false,
    floating: false,
    magneticStyle: false,
    shineSweep: false,
    particleBurst: false,
    glassReflection: false,
    motionBlur: false,
  },
};

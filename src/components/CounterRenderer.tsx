import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CounterConfig } from '../types';
import { THEME_MAP } from '../constants';

// Helper to determine if a character is a digit
const isDigit = (char: string) => /^\d$/.test(char);

interface DigitReelProps {
  digit: string;
  config: CounterConfig;
  index: number;
}

/**
 * 1. ODOMETER WHEEL COMPONENT
 * An individual wheel of numbers 0-9. Uses em-based translations so one
 * animation step always equals one rendered digit height.
 */
const OdometerReel: React.FC<DigitReelProps> = ({ digit, config, index }) => {
  const numValue = isDigit(digit) ? parseInt(digit, 10) : 0;
  const isTabular = config.typography.tabularNums;

  const springTransition = {
    type: 'spring',
    stiffness: config.spring.stiffness,
    damping: config.spring.damping,
    mass: config.spring.mass,
    velocity: config.spring.velocity,
    delay: config.stagger ? index * 0.03 : 0,
  };

  if (!isDigit(digit)) {
    return (
      <span className="inline-block" style={{ width: isTabular ? '0.6em' : 'auto', textAlign: 'center' }}>
        {digit}
      </span>
    );
  }

  return (
    <span 
      className="inline-flex overflow-hidden relative justify-center items-start h-[1em] leading-none align-middle"
      style={{ width: isTabular ? '0.68em' : '0.68em', textAlign: 'center' }}
    >
      <motion.div
        className="flex flex-col select-none"
        animate={{ y: `-${numValue}em` }}
        transition={springTransition}
        style={{ lineHeight: 1 }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <div 
            key={n} 
            className="flex justify-center items-center select-none"
            style={{ height: '1em', lineHeight: 1 }}
          >
            {n}
          </div>
        ))}
      </motion.div>
    </span>
  );
};

/**
 * 2. SLOT MACHINE REEL COMPONENT
 * Adds multiple full spinning round cycles before landing on the target digit.
 */
const SlotMachineReel: React.FC<DigitReelProps> = ({ digit, config, index }) => {
  const numValue = isDigit(digit) ? parseInt(digit, 10) : 0;
  const isTabular = config.typography.tabularNums;
  const [spinCount, setSpinCount] = useState(0);

  // Spin when the active digit changes to create the jackpot reels sensation
  useEffect(() => {
    setSpinCount(prev => prev + 1);
  }, [digit]);

  if (!isDigit(digit)) {
    return <span className={isTabular ? 'w-[0.6em] text-center' : ''}>{digit}</span>;
  }

  // Multiply the digits series to allow longer spin cycles
  // Reels contain 3 repeats of [0-9] so it looks like slot machines.
  // The layout translates down to the final target inside the third cycle block.
  const targetIndex = 20 + numValue; 
  const totalReels = Array.from({ length: 30 }, (_, i) => i % 10);

  // Strong snapping spring properties preset
  const slotTransition = {
    type: 'spring',
    stiffness: config.spring.stiffness * 1.2,
    damping: config.spring.damping * 0.9,
    mass: config.spring.mass,
    delay: config.stagger ? index * 0.04 : 0,
  };

  return (
    <span 
      className="inline-flex overflow-hidden relative justify-center items-start h-[1em] leading-none align-middle"
      style={{ width: isTabular ? '0.68em' : '0.68em', textAlign: 'center' }}
    >
      <motion.div
        className="flex flex-col select-none"
        animate={{ y: `-${targetIndex}em` }}
        transition={slotTransition}
        style={{ lineHeight: 1 }}
      >
        {totalReels.map((n, idx) => (
          <div 
            key={idx} 
            className="flex justify-center items-center select-none"
            style={{ height: '1em', lineHeight: 1 }}
          >
            {n}
          </div>
        ))}
      </motion.div>
      
      {/* Decorative center reel glass overlay line shadow */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/10 via-transparent to-black/10" />
    </span>
  );
};

/**
 * 3. RETRO FLIP CLOCK SEGMENT
 * Features physical rotating sheets splitting top and bottom.
 */
const FlipClockDigit: React.FC<DigitReelProps> = ({ digit, config, index }) => {
  const [displayDigit, setDisplayDigit] = useState(digit);
  const [prevDigit, setPrevDigit] = useState(digit);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    if (digit !== displayDigit) {
      setPrevDigit(displayDigit);
      setDisplayDigit(digit);
      setIsFlipped(true);
      const timer = setTimeout(() => setIsFlipped(false), 450);
      return () => clearTimeout(timer);
    }
  }, [digit, displayDigit]);

  const isTabular = config.typography.tabularNums;

  if (!isDigit(digit)) {
    return (
      <span
        className="inline-flex h-[1.08em] items-center justify-center leading-none"
        style={{ width: digit === ',' ? '0.32em' : '0.38em' }}
      >
        {digit}
      </span>
    );
  }

  return (
    <span 
      className="inline-flex flex-col justify-center items-center leading-none align-middle"
      style={{ width: isTabular ? '0.72em' : '0.72em' }}
    >
      <div 
        className="relative flex flex-col justify-center items-center rounded-md border shadow-md bg-zinc-900 border-zinc-700/60 overflow-hidden"
        style={{ 
          fontSize: 'inherit',
          width: '0.68em',
          height: '1.08em',
        }}
      >
        {/* UPPER HALF */}
        <div className="absolute top-0 right-0 left-0 h-1/2 overflow-hidden bg-gradient-to-b rounded-t-md from-zinc-800 to-zinc-900 border-b border-black/40 flex justify-center items-end">
          <span className="text-zinc-100 font-mono font-bold leading-none translate-y-1/2 select-none">
            {displayDigit}
          </span>
        </div>

        {/* LOWER HALF */}
        <div className="absolute right-0 bottom-0 left-0 h-1/2 overflow-hidden bg-gradient-to-t rounded-b-md from-zinc-950 to-zinc-900 flex justify-center items-start">
          <span className="text-zinc-100 font-mono font-bold leading-none -translate-y-1/2 select-none">
            {displayDigit}
          </span>
        </div>

        {/* FLIPPING FLAP */}
        <motion.div
          key={digit + '-' + isFlipped}
          className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-gradient-to-b from-zinc-800 to-zinc-900 rounded-t-md border-b border-black/40 flex justify-center items-end origin-bottom"
          initial={{ rotateX: 0 }}
          animate={isFlipped ? { rotateX: -180 } : { rotateX: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{ 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transformStyle: 'preserve-3d',
            zIndex: isFlipped ? 20 : 5,
          }}
        >
          <span className="text-zinc-100 font-mono font-bold leading-none translate-y-1/2 select-none">
            {prevDigit}
          </span>
        </motion.div>

        {/* Horizontal center slit divider */}
        <div className="absolute inset-x-0 top-1/2 h-[2px] bg-black/80 z-30 shadow-[0_1px_1px_rgba(255,255,255,0.1)]" />
      </div>
    </span>
  );
};

/**
 * 4. 7-SEGMENT LED DIGIT COMPONENT
 * Beautiful custom vector light bars representing retro scoreboard LED elements.
 */
const LEDDigit: React.FC<DigitReelProps> = ({ digit, config }) => {
  // 7 segments: top (A0), top-right (B1), bottom-right (C2), bottom (D3), bottom-left (E4), top-left (F5), middle (G6)
  const segmentsMap: Record<string, boolean[]> = {
    '0': [true, true, true, true, true, true, false],
    '1': [false, true, true, false, false, false, false],
    '2': [true, true, false, true, true, false, true],
    '3': [true, true, true, true, false, false, true],
    '4': [false, true, true, false, false, true, true],
    '5': [true, false, true, true, false, true, true],
    '6': [true, false, true, true, true, true, true],
    '7': [true, true, true, false, false, false, false],
    '8': [true, true, true, true, true, true, true],
    '9': [true, true, true, true, false, true, true],
    '-': [false, false, false, false, false, false, true],
    '.': [false, false, false, false, false, false, false], // special dot
    ',': [false, false, false, false, false, false, false],
    ' ': [false, false, false, false, false, false, false],
  };

  const activeSegments = segmentsMap[digit] || [false, false, false, false, false, false, false];
  const isDot = digit === '.' || digit === ',';

  // Neon glowing color classes based on active state
  const glowShadow = config.theme === 'cyberpunk' || config.effects.neon 
    ? 'drop-shadow-[0_0_8px_rgba(236,72,153,0.73)]' 
    : 'drop-shadow-[0_0_6px_rgba(245,158,11,0.6)]';

  const defaultColor = config.theme === 'cyberpunk' ? 'fill-fuchsia-500' : 'fill-amber-500';
  const dimColor = 'fill-zinc-800/20';

  if (isDot) {
    return (
      <span className="inline-flex items-end pb-2 px-1 justify-center select-none" style={{ width: '0.3em' }}>
        <svg viewBox="0 0 10 10" className="w-[0.25em] h-[0.25em]">
          <circle cx="5" cy="5" r="4.5" className={`${defaultColor} ${glowShadow}`} />
        </svg>
      </span>
    );
  }

  return (
    <span className="inline-flex justify-center items-center px-1" style={{ width: '0.85em', height: '1.4em' }}>
      <svg 
        viewBox="0 0 60 100" 
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.5))' }}
      >
        {/* G segment middle */}
        {/* SEGMENT A: Top */}
        <polygon 
          points="8,10 52,10 44,18 16,18" 
          className={`${activeSegments[0] ? defaultColor : dimColor} transition-all duration-300`} 
          style={{ filter: activeSegments[0] ? 'drop-shadow(0 0 2px currentColor)' : 'none' }}
        />
        
        {/* SEGMENT F: Top Left */}
        <polygon 
          points="6,12 14,20 14,46 6,52" 
          className={`${activeSegments[5] ? defaultColor : dimColor} transition-all duration-300`}
        />
        
        {/* SEGMENT B: Top Right */}
        <polygon 
          points="54,12 54,52 46,46 46,20" 
          className={`${activeSegments[1] ? defaultColor : dimColor} transition-all duration-300`}
        />
        
        {/* SEGMENT G: Middle */}
        <polygon 
          points="10,54 16,48 44,48 50,54 44,60 16,60" 
          className={`${activeSegments[6] ? defaultColor : dimColor} transition-all duration-300`}
        />
        
        {/* SEGMENT E: Bottom Left */}
        <polygon 
          points="6,56 14,62 14,88 6,92" 
          className={`${activeSegments[4] ? defaultColor : dimColor} transition-all duration-300`}
        />
        
        {/* SEGMENT C: Bottom Right */}
        <polygon 
          points="54,56 54,92 46,88 46,62" 
          className={`${activeSegments[2] ? defaultColor : dimColor} transition-all duration-300`}
        />
        
        {/* SEGMENT D: Bottom */}
        <polygon 
          points="8,94 16,86 44,86 52,94" 
          className={`${activeSegments[3] ? defaultColor : dimColor} transition-all duration-300`}
        />
      </svg>
    </span>
  );
};

/**
 * 5. CASINO REEL WITH MOTION BLUR
 * Combines high speed cycles with heavy linear CSS motion blur based on value shifts.
 */
const CasinoReelDigit: React.FC<DigitReelProps> = ({ digit, config, index }) => {
  const numValue = isDigit(digit) ? parseInt(digit, 10) : 0;
  const isTabular = config.typography.tabularNums;
  const [blurring, setBlurring] = useState(false);
  const prevDigitRef = useRef(digit);

  useEffect(() => {
    if (digit !== prevDigitRef.current) {
      setBlurring(true);
      const timer = setTimeout(() => {
        setBlurring(false);
      }, (config.duration * 1000) - 50);
      prevDigitRef.current = digit;
      return () => clearTimeout(timer);
    }
  }, [digit, config.duration]);

  if (!isDigit(digit)) {
    return <span className={isTabular ? 'w-[0.6em] text-center' : ''}>{digit}</span>;
  }

  // Multiply reels for extra slot-spinner motion
  const totalSlots = Array.from({ length: 40 }, (_, i) => i % 10);
  const finalIndex = 30 + numValue;

  return (
    <span 
      className="inline-flex overflow-hidden relative justify-center items-start h-[1em] leading-none align-middle"
      style={{ 
        width: isTabular ? '0.68em' : '0.68em', 
        textAlign: 'center',
      }}
    >
      <motion.div
        className="flex flex-col select-none"
        animate={{ y: `-${finalIndex}em` }}
        transition={{
          type: 'spring',
          stiffness: config.spring.stiffness * 0.9,
          damping: config.spring.damping * 1.1,
          mass: config.spring.mass,
          delay: config.stagger ? index * 0.05 : 0,
        }}
        style={{ 
          filter: blurring ? 'blur(4px)' : 'blur(0px)',
          lineHeight: 1,
          transition: blurring ? 'none' : 'filter 0.15s cubic-bezier(0.18, 0.89, 0.32, 1.28)',
        }}
      >
        {totalSlots.map((n, idx) => (
          <div 
            key={idx} 
            className="flex justify-center items-center"
            style={{ height: '1em', lineHeight: 1 }}
          >
            {n}
          </div>
        ))}
      </motion.div>
      <div className="absolute inset-x-0 top-0 h-[20%] bg-gradient-to-b from-zinc-950/80 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />
    </span>
  );
};


/**
 * MAIN COMPONENT DISPATCHER
 * Renders individual digits or entire structures depending on style configurations.
 */
interface CounterRendererProps {
  value: number;
  prevValue: number;
  config: CounterConfig;
}

export const CounterRenderer: React.FC<CounterRendererProps> = ({ value, prevValue, config }) => {
  // Formatted string converter with standard localization to handle cents or large numbers
  const formatNumber = (num: number): string => {
    // Show decimals if the slider config or layout suggests it. Standard decimals default: 0-2 bounds
    const hasDecimals = !Number.isInteger(num);
    const minDec = hasDecimals ? 2 : 0;
    const maxDec = hasDecimals ? 2 : 0;
    
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: minDec,
      maximumFractionDigits: maxDec,
    }).format(num);
  };

  const currentStr = formatNumber(value);
  const prevStr = formatNumber(prevValue);

  // Layout Animation presets for Framer Motion AnimatePresence
  const getTransitionVariants = () => {
    const isUp = value >= prevValue;
    
    switch (config.style) {
      case 'slide-up':
        return {
          initial: { y: isUp ? '100%' : '-100%', opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: isUp ? '-100%' : '100%', opacity: 0 },
        };
      case 'slide-down':
        return {
          initial: { y: isUp ? '-100%' : '100%', opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: isUp ? '100%' : '-100%', opacity: 0 },
        };
      case 'fade':
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
        };
      case 'scale':
        return {
          initial: { scale: 0.2, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 0.2, opacity: 0 },
        };
      case 'bounce':
        return {
          initial: { y: isUp ? 60 : -60, scale: 0.5, opacity: 0 },
          animate: { y: 0, scale: 1, opacity: 1 },
          exit: { y: isUp ? -60 : 60, scale: 0.5, opacity: 0 },
        };
      case 'elastic-spring':
        return {
          initial: { scale: 0.4, rotate: isUp ? 10 : -10, opacity: 0 },
          animate: { scale: 1, rotate: 0, opacity: 1 },
          exit: { scale: 0.4, rotate: isUp ? -10 : 10, opacity: 0 },
        };
      case 'morphing':
        return {
          initial: { filter: 'blur(10px) grayscale(100%)', scale: 0.8, opacity: 0 },
          animate: { filter: 'blur(0px) grayscale(0%)', scale: 1, opacity: 1 },
          exit: { filter: 'blur(10px) grayscale(100%)', scale: 1.2, opacity: 0 },
        };
      default:
        return {
          initial: { y: '50%', opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: '-50%', opacity: 0 },
        };
    }
  };

  const animVariants = getTransitionVariants();
  const springTransition = {
    type: 'spring',
    stiffness: config.spring.stiffness,
    damping: config.spring.damping,
    mass: config.spring.mass,
    velocity: config.spring.velocity,
  };

  // Determine typeface rules
  const fontStyle = {
    fontFamily: config.typography.fontFamily,
    fontSize: `${config.typography.fontSize}px`,
    fontWeight: config.typography.fontWeight,
    letterSpacing: `${config.typography.letterSpacing}px`,
    lineHeight: config.typography.lineHeight,
    fontVariantNumeric: `${config.typography.monospace ? 'monospace' : ''} ${config.typography.tabularNums ? 'tabular-nums' : ''}`,
    textShadow: config.typography.textShadow ? '0 10px 25px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.1)' : 'none',
  };

  // Apply special styling overrides if needed
  const activeTheme = THEME_MAP[config.theme];
  const textColor = config.customTextColor || activeTheme.text;

  // Render whole number vs digit-by-digit
  const renderContent = () => {
    // 1. Digital LED Style
    if (config.style === 'digital-led') {
      return (
        <div className="flex flex-row justify-center items-center font-mono">
          {currentStr.split('').map((char, index) => (
            <LEDDigit key={`${char}-${index}`} digit={char} config={config} index={index} />
          ))}
        </div>
      );
    }

    // 2. flip-clock style (always uses split components)
    if (config.style === 'flip-clock') {
      return (
        <div className="flex flex-row justify-center items-center gap-[0.08em] leading-none">
          {currentStr.split('').map((char, index) => (
            <FlipClockDigit key={`${index}-${char}`} digit={char} config={config} index={index} />
          ))}
        </div>
      );
    }

    // 3. Odometer Roll Style
    if (config.style === 'odometer' || config.style === 'mechanical') {
      const isMech = config.style === 'mechanical';
      return (
        <div 
          className={`flex flex-row inline-flex justify-center items-center ${
            isMech 
              ? 'px-4 py-2 bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100 rounded-xl border border-zinc-800 shadow-[inset_0_12px_18px_rgba(0,0,0,0.9),inset_0_-12px_18px_rgba(0,0,0,0.9)] divide-x divide-zinc-950/60 font-mono tracking-tight gap-0' 
              : ''
          }`}
        >
          {currentStr.split('').map((char, index) => (
            <div 
              key={`${index}-${char}`} 
              className={isMech && isDigit(char) ? 'px-1 bg-zinc-900/40 relative shadow-inner flex justify-center items-center' : ''}
            >
              <OdometerReel digit={char} config={config} index={index} />
              {isMech && isDigit(char) && (
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-black/30 pointer-events-none z-10" />
              )}
            </div>
          ))}
        </div>
      );
    }

    // 4. Slot Machine Style
    if (config.style === 'slot-machine') {
      return (
        <div className="flex flex-row justify-center items-center">
          {currentStr.split('').map((char, index) => (
            <SlotMachineReel key={`${index}-${char}`} digit={char} config={config} index={index} />
          ))}
        </div>
      );
    }

    // 5. Casino Reel
    if (config.style === 'casino-reel') {
      return (
        <div className="flex flex-row justify-center items-center">
          {currentStr.split('').map((char, index) => (
            <CasinoReelDigit key={`${index}-${char}`} digit={char} config={config} index={index} />
          ))}
        </div>
      );
    }

    // 6. Liquid (Gooey) Transition
    if (config.style === 'liquid') {
      return (
        <div 
          className="flex flex-row justify-center items-center relative" 
          style={{ filter: 'url(#liquid-goo-filter)' }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {currentStr.split('').map((char, index) => {
              const isCharDigit = isDigit(char);
              return (
                <motion.div
                  key={`${index}-${char}`}
                  className="inline-block relative"
                  initial={{ opacity: 0, scale: 0.3, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.2, y: -15 }}
                  transition={{ 
                    type: 'spring', 
                    stiffness: 90, 
                    damping: 15,
                    delay: config.stagger ? index * 0.02 : 0,
                  }}
                  style={{ 
                    width: config.typography.tabularNums && isCharDigit ? '0.62em' : 'auto', 
                    textAlign: 'center',
                  }}
                >
                  {char}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      );
    }

    // 7. Base Digit-by-Digit vs Whole String updates for other transition classes
    if (config.digitByDigit) {
      return (
        <div className="flex flex-row justify-center items-center overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            {currentStr.split('').map((char, index) => {
              const isCharDigit = isDigit(char);
              return (
                <motion.span
                  key={`${index}-${char}`}
                  className="inline-block"
                  style={{ 
                    width: (config.typography.tabularNums && isCharDigit) ? '0.62em' : 'auto', 
                    textAlign: 'center',
                  }}
                  variants={animVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  transition={springTransition}
                >
                  {char}
                </motion.span>
              );
            })}
          </AnimatePresence>
        </div>
      );
    }

    // Whole number replacement block
    return (
      <div className="overflow-hidden py-1">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={currentStr}
            variants={animVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={springTransition}
            className="flex justify-center items-center"
          >
            {currentStr}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  };

  const isFinancial = config.style === 'financial-ticker';
  const isUp = value >= prevValue;

  return (
    <div 
      className={`relative select-none flex min-w-0 max-w-full items-center justify-center ${textColor}`}
      style={fontStyle}
    >
      {/* 1. liquid goo master SVG filters injected onto frame */}
      {config.style === 'liquid' && (
        <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <filter id="liquid-goo-filter">
              <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
              <feColorMatrix 
                in="blur" 
                mode="matrix" 
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -11" 
                result="liquid" 
              />
              <feComposite in="SourceGraphic" in2="liquid" operator="atop" />
            </filter>
          </defs>
        </svg>
      )}

      {/* Financial Ticker direction badges */}
      {isFinancial && (
        <motion.span 
          key={isUp + '-' + value}
          initial={{ x: -12, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className={`mr-2 font-sans text-[0.48em] font-extrabold flex shrink-0 items-center gap-1 px-2 py-1 rounded-md ${
            isUp ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'
          }`}
        >
          {isUp ? 'UP' : 'DOWN'}
        </motion.span>
      )}

      {renderContent()}
    </div>
  );
};

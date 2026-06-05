import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DeltaAnimation } from '../types';

interface DeltaBadgeProps {
  value: number;
  prevValue: number;
  animation: DeltaAnimation;
  show: boolean;
}

export const DeltaBadge: React.FC<DeltaBadgeProps> = ({ value, prevValue, animation, show }) => {
  const [triggerCount, setTriggerCount] = useState(0);
  const [diffText, setDiffText] = useState('');
  const [isPositive, setIsPositive] = useState(true);

  useEffect(() => {
    if (value !== prevValue && prevValue !== 0) {
      const diff = value - prevValue;
      const pct = prevValue !== 0 ? ((diff / Math.abs(prevValue)) * 100).toFixed(1) : '0.0';
      const isPos = diff >= 0;
      
      const sign = isPos ? '+' : '';
      // Randomly show percentage or direct integers for authentic dashboard vibes
      const isPercent = Math.random() > 0.6;
      const text = isPercent ? `${sign}${pct}%` : `${sign}${diff.toFixed(Number.isInteger(diff) ? 0 : 2)}`;
      
      setDiffText(text);
      setIsPositive(isPos);
      setTriggerCount(prev => prev + 1);
    }
  }, [value, prevValue]);

  if (!show || triggerCount === 0 || value === prevValue) return null;

  // Variants map for the 9 delta animations
  const getVariants = () => {
    switch (animation) {
      case 'slide-up':
        return {
          initial: { y: 20, opacity: 0, scale: 0.9 },
          animate: { y: 0, opacity: 1, scale: 1 },
          exit: { y: -20, opacity: 0, scale: 0.95 },
        };
      case 'slide-down':
        return {
          initial: { y: -20, opacity: 0, scale: 0.9 },
          animate: { y: 0, opacity: 1, scale: 1 },
          exit: { y: 20, opacity: 0, scale: 0.95 },
        };
      case 'fade':
        return {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
        };
      case 'pop':
        return {
          initial: { scale: 0.3, opacity: 0 },
          animate: { scale: [1.2, 0.95, 1], opacity: 1 },
          exit: { scale: 0.8, opacity: 0 },
        };
      case 'scale':
        return {
          initial: { scale: 0, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 1.3, opacity: 0 },
        };
      case 'bounce':
        return {
          initial: { y: 30, opacity: 0 },
          animate: { 
            y: [30, -10, 5, 0], 
            opacity: 1,
          },
          exit: { y: -30, opacity: 0 },
        };
      case 'fly-in':
        return {
          initial: { x: 40, opacity: 0, scale: 0.8 },
          animate: { x: 0, opacity: 1, scale: 1 },
          exit: { x: -40, opacity: 0, scale: 0.8 },
        };
      case 'glow':
        return {
          initial: { opacity: 0, filter: 'drop-shadow(0 0 0px rgba(0,0,0,0))' },
          animate: { 
            opacity: 1, 
            filter: isPositive 
              ? 'drop-shadow(0 0 10px rgba(16,185,129,0.8))' 
              : 'drop-shadow(0 0 10px rgba(239,68,68,0.8))' 
          },
          exit: { opacity: 0 },
        };
      case 'pulse':
        return {
          initial: { opacity: 0, scale: 0.9 },
          animate: { 
            opacity: 1, 
            scale: [0.9, 1.15, 1],
          },
          exit: { opacity: 0, scale: 0.9 },
        };
      default:
        return {
          initial: { y: 15, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          exit: { y: -15, opacity: 0 },
        };
    }
  };

  const colors = isPositive 
    ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' 
    : 'text-rose-500 bg-rose-500/10 border-rose-500/20';

  // Apply custom transition stiffness for bounces
  const transition = {
    type: 'spring',
    stiffness: animation === 'bounce' || animation === 'pop' ? 240 : 150,
    damping: animation === 'bounce' ? 12 : 18,
  };

  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        key={`${triggerCount}-${diffText}`}
        initial="initial"
        animate="animate"
        exit="exit"
        variants={getVariants()}
        transition={transition}
        className={`absolute top-4 right-4 flex items-center font-mono text-xs font-bold px-2 py-1 rounded border shadow-sm pointer-events-none z-10 ${colors}`}
      >
        {diffText}
      </motion.div>
    </AnimatePresence>
  );
};

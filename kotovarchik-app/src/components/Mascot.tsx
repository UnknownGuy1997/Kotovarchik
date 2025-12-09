import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

export const Mascot = ({ className, mood = 'happy' }: { className?: string; mood?: 'happy' | 'cooking' | 'thinking' }) => {
  return (
    <motion.div
      className={cn('relative w-16 h-16', className)}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1, rotate: [0, -5, 5, 0] }}
      transition={{ duration: 0.5, ease: "backOut" }}
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Simple Cute Cat Face */}
        <motion.circle 
            cx="50" cy="60" r="35" fill="#3C2F2F" 
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        />
        {/* Ears */}
        <path d="M25 40 L15 15 L45 35 Z" fill="#3C2F2F" />
        <path d="M75 40 L85 15 L55 35 Z" fill="#3C2F2F" />
        
        {/* Chef Hat */}
        <path d="M30 35 L30 20 C30 10 70 10 70 20 L70 35 Z" fill="#FFFFFF" stroke="#3C2F2F" strokeWidth="2"/>
        <path d="M30 35 L70 35" stroke="#3C2F2F" strokeWidth="2"/>
        
        {/* Eyes */}
        <circle cx="38" cy="55" r="3" fill="#FFF" />
        <circle cx="62" cy="55" r="3" fill="#FFF" />
        
        {/* Cheeks */}
        <circle cx="35" cy="65" r="4" fill="#FFBC7D" opacity="0.6"/>
        <circle cx="65" cy="65" r="4" fill="#FFBC7D" opacity="0.6"/>

        {/* Mouth */}
        {mood === 'happy' && <path d="M45 65 Q50 68 55 65" stroke="#FFF" strokeWidth="2" strokeLinecap="round"/>}
        {mood === 'thinking' && <path d="M45 65 H55" stroke="#FFF" strokeWidth="2" strokeLinecap="round"/>}
        {mood === 'cooking' && <circle cx="50" cy="68" r="3" fill="#FFF"/>}
      </svg>
    </motion.div>
  );
};

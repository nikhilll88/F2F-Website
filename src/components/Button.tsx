import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#C8A45C] text-[#0B0B0D] hover:bg-[#DDBB78] font-semibold shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A45C]',
  secondary:
    'bg-white/[0.04] text-[#F5F1EA] border border-white/15 hover:bg-white/[0.09] hover:border-white/25 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A45C]',
  ghost:
    'bg-transparent text-[#F5F1EA] hover:text-[#C8A45C] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A45C]',
  dark:
    'bg-[#0B0B0D] text-[#F5F1EA] hover:bg-[#1E2025] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0D]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs min-h-[38px]',
  md: 'px-5 py-2.5 text-sm min-h-[44px]',
  lg: 'px-7 py-3.5 text-sm sm:text-base min-h-[48px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  magnetic = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const prefersReduced = useReducedMotion();

  const baseClass = `inline-flex items-center justify-center gap-2 rounded-xl whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (magnetic && !prefersReduced) {
    return (
      <motion.button
        whileHover={{ y: -1.5, scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className={baseClass}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <button className={baseClass} {...props}>
      {children}
    </button>
  );
}

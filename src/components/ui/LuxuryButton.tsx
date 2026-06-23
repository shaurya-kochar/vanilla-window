'use client';

import { motion } from 'framer-motion';
import { luxuryEase } from '@/lib/animations';
import Link from 'next/link';
import { type ReactNode } from 'react';

interface LuxuryButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'filled' | 'outlined';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export default function LuxuryButton({
  children,
  href,
  variant = 'filled',
  className = '',
  onClick,
  type = 'button',
}: LuxuryButtonProps) {
  const baseStyles =
    'relative inline-flex items-center justify-center px-8 py-3.5 text-sm font-body uppercase tracking-[0.2em] overflow-hidden transition-colors duration-500';

  const variants = {
    filled:
      'bg-burgundy text-vanilla hover:bg-burgundy-dark',
    outlined:
      'bg-transparent text-burgundy border border-burgundy hover:bg-burgundy hover:text-vanilla',
  };

  const buttonContent = (
    <motion.span
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.3, ease: luxuryEase }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return <Link href={href}>{buttonContent}</Link>;
  }

  return (
    <button type={type} onClick={onClick}>
      {buttonContent}
    </button>
  );
}

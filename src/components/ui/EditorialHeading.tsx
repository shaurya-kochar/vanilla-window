'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { luxuryEase } from '@/lib/animations';

interface EditorialHeadingProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  className?: string;
  accent?: boolean;
}

export default function EditorialHeading({
  children,
  as: Tag = 'h2',
  className = '',
  accent = false,
}: EditorialHeadingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const MotionTag = motion.create(Tag);

  return (
    <MotionTag
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 1, ease: luxuryEase }}
      className={`${accent ? 'font-accent' : 'font-heading'} ${className}`}
    >
      {children}
    </MotionTag>
  );
}

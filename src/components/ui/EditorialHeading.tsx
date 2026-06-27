'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, type ReactNode, type CSSProperties } from 'react';
import { luxuryEase } from '@/lib/animations';

interface EditorialHeadingProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  className?: string;
  style?: CSSProperties;
}

export default function EditorialHeading({
  children,
  as: Tag = 'h2',
  className = '',
  style,
}: EditorialHeadingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  const MotionTag = motion.create(Tag);

  return (
    <MotionTag
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 1.1, ease: luxuryEase }}
      className={`font-heading ${className}`}
      style={style}
    >
      {children}
    </MotionTag>
  );
}

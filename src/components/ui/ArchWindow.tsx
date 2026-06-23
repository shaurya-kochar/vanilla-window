'use client';

import { type ReactNode } from 'react';

interface ArchWindowProps {
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-72 h-96',
  lg: 'w-96 h-[500px]',
  hero: 'w-[420px] h-[580px] md:w-[500px] md:h-[680px] lg:w-[560px] lg:h-[760px]',
};

export default function ArchWindow({
  children,
  className = '',
  size = 'md',
}: ArchWindowProps) {
  return (
    <div
      className={`relative overflow-hidden ${sizeMap[size]} ${className}`}
      style={{
        borderRadius: '50% 50% 0 0 / 35% 35% 0 0',
      }}
    >
      {/* Arch window frame border */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          borderRadius: '50% 50% 0 0 / 35% 35% 0 0',
          border: '3px solid #8d2d32',
        }}
      />
      {/* Vertical divider */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-burgundy/30 z-10 pointer-events-none -translate-x-1/2" />
      {/* Horizontal divider */}
      <div className="absolute top-[40%] left-0 right-0 h-[2px] bg-burgundy/30 z-10 pointer-events-none" />
      {/* Content */}
      <div className="relative w-full h-full overflow-hidden" style={{ borderRadius: '50% 50% 0 0 / 35% 35% 0 0' }}>
        {children}
      </div>
    </div>
  );
}

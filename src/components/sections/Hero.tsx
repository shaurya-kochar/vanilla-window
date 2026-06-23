'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import ArchWindow from '@/components/ui/ArchWindow';
import { luxuryEase, luxuryEaseSlow } from '@/lib/animations';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-vanilla overflow-hidden">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #8d2d32 1px, transparent 0)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 pt-24 lg:pt-0">
          {/* Left: Editorial Typography */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mb-6"
            >
              <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70">
                A Luxury Patisserie
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: luxuryEaseSlow }}
              className="font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-charcoal leading-[0.95] mb-8"
            >
              Where<br />
              <span className="text-burgundy italic">Art</span> Meets<br />
              <span className="text-burgundy italic">Flavour</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease: luxuryEase }}
              className="font-body text-base md:text-lg text-charcoal-light max-w-md mx-auto lg:mx-0 leading-relaxed mb-10"
            >
              Every creation at Vanilla Window is a work of art — handcrafted 
              with intention, presented with elegance, savoured with emotion.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: luxuryEase }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <a
                href="/collections"
                className="inline-flex items-center px-10 py-4 bg-burgundy text-vanilla font-body text-xs uppercase tracking-[0.2em] hover:bg-burgundy-dark transition-colors duration-500"
              >
                Explore Collections
              </a>
              <a
                href="/about"
                className="inline-flex items-center px-10 py-4 border border-burgundy text-burgundy font-body text-xs uppercase tracking-[0.2em] hover:bg-burgundy hover:text-vanilla transition-colors duration-500"
              >
                Our Story
              </a>
            </motion.div>
          </div>

          {/* Right: Arch Window with Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.4, ease: luxuryEaseSlow }}
            className="flex-shrink-0 order-1 lg:order-2"
          >
            <ArchWindow size="hero">
              <Image
                src="/images/hero-cake.png"
                alt="Luxury celebration cake viewed through an arch window"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 560px"
              />
            </ArchWindow>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] uppercase tracking-[0.3em] text-charcoal-light">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-8 bg-burgundy/40"
        />
      </motion.div>
    </section>
  );
}

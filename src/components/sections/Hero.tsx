'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import ArchWindow from '@/components/ui/ArchWindow';
import { luxuryEase, luxuryEaseSlow } from '@/lib/animations';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-vanilla overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #8d2d32 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="site-container relative z-10 w-full">
        {/*
          Two-column hero layout.
          Left: editorial text block
          Right: arch window image (fixed proportional size)
          Gap is generous to breathe.
        */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 items-center"
          style={{ gap: '80px', paddingTop: '88px' /* header height offset */ }}
        >
          {/* ── Left: Typography ─────────────────── */}
          <div className="order-2 lg:order-1">
            {/* Label — sits slightly above the heading, optically */}
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="section-label mb-5 block"
            >
              A Luxury Patisserie
            </motion.span>

            {/* Display Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, delay: 0.55, ease: luxuryEaseSlow }}
              className="font-heading text-charcoal leading-[0.92] tracking-tight mb-8"
              style={{ fontSize: 'clamp(52px, 6vw, 88px)' }}
            >
              Where<br />
              <em className="text-burgundy not-italic">Art</em> Meets<br />
              <em className="text-burgundy">Flavour</em>
            </motion.h1>

            {/* Body */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.85, ease: luxuryEase }}
              className="font-body text-charcoal-light leading-[1.75]"
              style={{ fontSize: '16px', maxWidth: '400px', marginBottom: '40px' }}
            >
              Every creation at Vanilla Window is a work of art — handcrafted
              with intention, presented with elegance, savoured with emotion.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.05, ease: luxuryEase }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="/collections"
                className="inline-flex items-center font-body uppercase tracking-[0.18em] text-vanilla bg-burgundy hover:bg-burgundy-dark transition-colors duration-500"
                style={{ fontSize: '11px', padding: '14px 32px' }}
              >
                Explore Collections
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center font-body uppercase tracking-[0.18em] text-burgundy border border-burgundy hover:bg-burgundy hover:text-vanilla transition-colors duration-500"
                style={{ fontSize: '11px', padding: '14px 32px' }}
              >
                Our Story
              </Link>
            </motion.div>
          </div>

          {/* ── Right: Arch Window Image ─────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.3, ease: luxuryEaseSlow }}
            className="flex-shrink-0 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <ArchWindow size="hero">
              <Image
                src="/images/hero-cake.png"
                alt="A luxury celebration cake presented through an arch window"
                fill
                className="object-cover object-center"
                priority
                sizes="(max-width: 768px) 90vw, 580px"
              />
            </ArchWindow>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator — centered at bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span
          className="font-body text-charcoal-light/50 uppercase tracking-[0.3em]"
          style={{ fontSize: '9px' }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px bg-burgundy/30"
          style={{ height: '32px' }}
        />
      </motion.div>
    </section>
  );
}

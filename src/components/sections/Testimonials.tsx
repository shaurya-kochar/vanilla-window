'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { testimonials } from '@/data/testimonials';
import { luxuryEase } from '@/lib/animations';

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-spacing bg-beige">
      <div className="site-container">
        {/* Centred, constrained to reading width */}
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>

          {/* ── Section Header ───────────────── */}
          <div className="text-center" style={{ marginBottom: '64px' }}>
            <SectionReveal>
              <span className="section-label" style={{ display: 'block' }}>
                Words of Praise
              </span>
            </SectionReveal>
            <EditorialHeading
              as="h2"
              className="font-heading text-charcoal"
              style={{ fontSize: 'clamp(32px, 3.5vw, 48px)', lineHeight: '1.1' }}
            >
              What They <em className="text-burgundy">Say</em>
            </EditorialHeading>
          </div>

          {/* ── Testimonial Carousel ──────────── */}
          <SectionReveal>
            <div
              className="text-center relative flex flex-col items-center justify-center"
              style={{ minHeight: '240px' }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.6, ease: luxuryEase }}
                >
                  {/* Decorative open-quote */}
                  <span
                    className="font-heading text-burgundy/15 block select-none"
                    style={{ fontSize: '80px', lineHeight: '1', marginBottom: '0' }}
                  >
                    &ldquo;
                  </span>
                  <p
                    className="font-heading text-charcoal italic"
                    style={{
                      fontSize: 'clamp(18px, 2.2vw, 26px)',
                      lineHeight: '1.55',
                      maxWidth: '560px',
                      margin: '0 auto 32px',
                    }}
                  >
                    {testimonials[current].quote}
                  </p>
                  <div className="luxury-separator mx-auto" style={{ marginBottom: '16px' }} />
                  <p
                    className="font-body text-burgundy uppercase tracking-[0.2em]"
                    style={{ fontSize: '11px', marginBottom: '4px' }}
                  >
                    {testimonials[current].author}
                  </p>
                  <p
                    className="font-body text-charcoal-light"
                    style={{ fontSize: '12px' }}
                  >
                    {testimonials[current].occasion}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <div
              className="flex items-center justify-center"
              style={{ gap: '24px', marginTop: '48px' }}
            >
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="font-body text-burgundy border border-burgundy/30 hover:bg-burgundy hover:text-vanilla hover:border-burgundy transition-colors duration-400 flex items-center justify-center"
                style={{ width: '40px', height: '40px' }}
              >
                ←
              </button>
              <span
                className="font-body text-charcoal-light tracking-widest"
                style={{ fontSize: '11px' }}
              >
                {current + 1} / {testimonials.length}
              </span>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="font-body text-burgundy border border-burgundy/30 hover:bg-burgundy hover:text-vanilla hover:border-burgundy transition-colors duration-400 flex items-center justify-center"
                style={{ width: '40px', height: '40px' }}
              >
                →
              </button>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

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
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-28 md:py-40 bg-beige">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <SectionReveal>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              Words of Praise
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="text-4xl md:text-5xl text-charcoal leading-[1.1]"
          >
            What They <span className="italic text-burgundy">Say</span>
          </EditorialHeading>
        </div>

        {/* Testimonial */}
        <SectionReveal>
          <div className="relative text-center min-h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: luxuryEase }}
              >
                {/* Quote mark */}
                <span className="font-heading text-6xl text-burgundy/20 block mb-4">
                  &ldquo;
                </span>
                <p className="font-heading text-xl md:text-2xl lg:text-3xl text-charcoal italic leading-relaxed mb-8 max-w-2xl mx-auto">
                  {testimonials[current].quote}
                </p>
                <div className="luxury-separator mx-auto mb-4" />
                <p className="font-body text-sm text-burgundy uppercase tracking-[0.15em]">
                  {testimonials[current].author}
                </p>
                <p className="font-body text-xs text-charcoal-light mt-1">
                  {testimonials[current].occasion}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-8 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 border border-burgundy/30 flex items-center justify-center text-burgundy hover:bg-burgundy hover:text-vanilla transition-colors duration-400"
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <span className="font-body text-xs text-charcoal-light tracking-wider">
              {current + 1} / {testimonials.length}
            </span>
            <button
              onClick={next}
              className="w-10 h-10 border border-burgundy/30 flex items-center justify-center text-burgundy hover:bg-burgundy hover:text-vanilla transition-colors duration-400"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

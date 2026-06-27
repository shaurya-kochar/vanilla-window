'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { luxuryEase } from '@/lib/animations';

export default function OrderPage() {
  return (
    <section
      className="bg-vanilla flex items-center justify-center text-center"
      style={{ minHeight: '100vh' }}
    >
      <div className="site-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: luxuryEase }}
        >
          <span className="section-label" style={{ display: 'block', marginBottom: '20px' }}>
            Place Your Order
          </span>
          <h1
            className="font-heading text-charcoal"
            style={{ fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: '1.05', marginBottom: '24px' }}
          >
            Coming <em className="text-burgundy">Soon</em>
          </h1>
          <p
            className="font-body text-charcoal-light mx-auto"
            style={{ fontSize: '15px', lineHeight: '1.8', maxWidth: '380px', marginBottom: '48px' }}
          >
            Our online ordering experience is being crafted with the same
            attention to detail as every creation that leaves our atelier.
          </p>
          <div className="flex flex-wrap items-center justify-center" style={{ gap: '16px' }}>
            <Link
              href="/celebrations"
              className="inline-flex items-center font-body text-vanilla bg-burgundy hover:bg-burgundy-dark transition-colors duration-500 uppercase tracking-[0.18em]"
              style={{ fontSize: '11px', padding: '14px 32px' }}
            >
              Request Bespoke
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center font-body text-burgundy border border-burgundy hover:bg-burgundy hover:text-vanilla transition-colors duration-500 uppercase tracking-[0.18em]"
              style={{ fontSize: '11px', padding: '14px 32px' }}
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

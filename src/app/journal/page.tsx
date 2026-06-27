'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import { articles } from '@/data/journal';
import { luxuryEase } from '@/lib/animations';

export default function JournalPage() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      {/* ── Hero ─────────────────────────────── */}
      <section
        className="bg-vanilla text-center"
        style={{ paddingTop: '160px', paddingBottom: '64px' }}
      >
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase }}
          >
            <span className="section-label" style={{ display: 'block', marginBottom: '16px' }}>
              The Journal
            </span>
            <h1
              className="font-heading text-charcoal"
              style={{ fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: '0.92', marginBottom: '20px' }}
            >
              Stories of <em className="text-burgundy">Craft</em>
            </h1>
            <p
              className="font-body text-charcoal-light mx-auto"
              style={{ fontSize: '15px', lineHeight: '1.8', maxWidth: '380px' }}
            >
              Behind every creation lies a story — of ingredients, technique,
              and the relentless pursuit of perfection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Featured Article ─────────────────── */}
      <section className="bg-vanilla" style={{ paddingBottom: '80px' }}>
        <div className="site-container">
          <SectionReveal>
            <Link href={`/journal/${featured.slug}`} className="group block">
              <div
                className="grid grid-cols-1 lg:grid-cols-2 items-center"
                style={{ gap: '64px' }}
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <span
                    className="font-body text-burgundy/60 uppercase tracking-[0.25em]"
                    style={{ fontSize: '10px', display: 'block', marginBottom: '12px' }}
                  >
                    Featured · {featured.category} · {featured.readTime}
                  </span>
                  <h2
                    className="font-heading text-charcoal group-hover:text-burgundy transition-colors duration-400"
                    style={{ fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: '1.1', marginBottom: '12px' }}
                  >
                    {featured.title}
                  </h2>
                  <p
                    className="font-accent text-charcoal-light italic"
                    style={{ fontSize: '18px', marginBottom: '20px' }}
                  >
                    {featured.subtitle}
                  </p>
                  <div className="luxury-separator" style={{ marginBottom: '20px' }} />
                  <p
                    className="font-body text-charcoal-light leading-[1.8]"
                    style={{ fontSize: '15px', maxWidth: '420px', marginBottom: '24px' }}
                  >
                    {featured.excerpt}
                  </p>
                  <span
                    className="font-body text-burgundy uppercase tracking-[0.18em]"
                    style={{ fontSize: '11px' }}
                  >
                    Read Article →
                  </span>
                </div>
              </div>
            </Link>
          </SectionReveal>
        </div>
      </section>

      {/* ── Article Grid ─────────────────────── */}
      <section className="section-spacing bg-beige">
        <div className="site-container">
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
            style={{ gap: '48px' }}
          >
            {rest.map((article, index) => (
              <SectionReveal key={article.slug} delay={index * 0.12}>
                <Link href={`/journal/${article.slug}`} className="group block">
                  <div
                    className="relative overflow-hidden"
                    style={{ aspectRatio: '3/4', marginBottom: '20px' }}
                  >
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <span
                    className="font-body text-burgundy/60 uppercase tracking-[0.25em]"
                    style={{ fontSize: '10px', display: 'block', marginBottom: '8px' }}
                  >
                    {article.category} · {article.readTime}
                  </span>
                  <h3
                    className="font-heading text-charcoal group-hover:text-burgundy transition-colors duration-400"
                    style={{ fontSize: '22px', lineHeight: '1.15', marginBottom: '10px' }}
                  >
                    {article.title}
                  </h3>
                  <p
                    className="font-body text-charcoal-light leading-[1.75]"
                    style={{ fontSize: '13px' }}
                  >
                    {article.excerpt.substring(0, 100)}…
                  </p>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

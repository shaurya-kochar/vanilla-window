'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { collections } from '@/data/collections';
import { luxuryEase } from '@/lib/animations';

export default function FeaturedCollections() {
  return (
    <section className="section-spacing bg-beige">
      <div className="site-container">

        {/* ── Section Header ───────────────── */}
        <div className="text-center" style={{ marginBottom: '80px' }}>
          <SectionReveal>
            <span className="section-label" style={{ justifyContent: 'center', display: 'block' }}>
              Our Collections
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="font-heading text-charcoal leading-[1.05]"
            style={{ fontSize: 'clamp(36px, 4vw, 56px)', marginBottom: '20px' }}
          >
            Curated <em className="text-burgundy">Creations</em>
          </EditorialHeading>
          <SectionReveal>
            <p
              className="font-body text-charcoal-light mx-auto"
              style={{ fontSize: '15px', maxWidth: '420px', lineHeight: '1.8' }}
            >
              Each collection tells a story — discover our world of handcrafted
              luxury through four carefully curated ranges.
            </p>
          </SectionReveal>
        </div>

        {/* ── Collections Grid ─────────────── */}
        <div
          className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: '48px' }}
        >
          {collections.map((collection, index) => (
            <SectionReveal key={collection.slug} delay={index * 0.12}>
              <Link href={`/collections?category=${collection.slug}`}>
                <motion.div
                  className="group cursor-pointer"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.5, ease: luxuryEase }}
                >
                  {/* Image */}
                  <div
                    className="relative overflow-hidden"
                    style={{ aspectRatio: '4/3', marginBottom: '24px' }}
                  >
                    <Image
                      src={collection.image}
                      alt={collection.name}
                      fill
                      className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/8 transition-colors duration-700" />
                  </div>

                  {/* Text */}
                  <div>
                    <span
                      className="font-body text-burgundy/60 uppercase tracking-[0.28em]"
                      style={{ fontSize: '10px', display: 'block', marginBottom: '8px' }}
                    >
                      {collection.tagline}
                    </span>
                    <h3
                      className="font-heading text-charcoal group-hover:text-burgundy transition-colors duration-500"
                      style={{ fontSize: '28px', marginBottom: '10px', lineHeight: '1.1' }}
                    >
                      {collection.name}
                    </h3>
                    <p
                      className="font-body text-charcoal-light leading-[1.75]"
                      style={{ fontSize: '14px', maxWidth: '380px', marginBottom: '16px' }}
                    >
                      {collection.description}
                    </p>
                    <span
                      className="font-body text-burgundy uppercase tracking-[0.18em] group-hover:gap-3 inline-flex items-center gap-2 transition-all duration-400"
                      style={{ fontSize: '11px' }}
                    >
                      Explore <span className="inline-block group-hover:translate-x-1 transition-transform duration-400">→</span>
                    </span>
                  </div>
                </motion.div>
              </Link>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

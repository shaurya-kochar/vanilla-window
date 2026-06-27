'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { collections, allProducts } from '@/data/collections';
import { luxuryEase } from '@/lib/animations';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function CollectionsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const [activeFilter, setActiveFilter] = useState(initialCategory);

  const filters = [
    { value: 'all', label: 'All Creations' },
    ...collections.map((c) => ({ value: c.slug, label: c.name })),
  ];

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'all') return allProducts;
    return allProducts.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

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
              Our Collections
            </span>
            <h1
              className="font-heading text-charcoal"
              style={{ fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: '0.92', marginBottom: '24px' }}
            >
              A Gallery of<br />
              <em className="text-burgundy">Edible Art</em>
            </h1>
            <p
              className="font-body text-charcoal-light mx-auto"
              style={{ fontSize: '15px', lineHeight: '1.8', maxWidth: '400px' }}
            >
              Every creation is handcrafted with intention — browse our
              collections and discover the artistry within.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filter Bar ───────────────────────── */}
      <div
        className="bg-vanilla sticky top-[88px] z-30"
        style={{ borderTop: '1px solid var(--color-beige-dark)', borderBottom: '1px solid var(--color-beige-dark)' }}
      >
        <div className="site-container">
          <div
            className="flex items-center justify-center overflow-x-auto"
            style={{ gap: '40px', paddingTop: '20px', paddingBottom: '20px' }}
          >
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`font-body uppercase tracking-[0.2em] whitespace-nowrap transition-all duration-400 border-b ${
                  activeFilter === filter.value
                    ? 'text-burgundy border-burgundy'
                    : 'text-charcoal-light border-transparent hover:text-burgundy'
                }`}
                style={{ fontSize: '11px', paddingBottom: '2px' }}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Products Grid ────────────────────── */}
      <section className="section-spacing bg-vanilla">
        <div className="site-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: luxuryEase }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              style={{ gap: '48px' }}
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: index * 0.08, ease: luxuryEase }}
                >
                  <Link href={`/collections/${product.slug}`} className="group block">
                    {/* Arch image */}
                    <div
                      className="relative overflow-hidden"
                      style={{
                        aspectRatio: '3/4',
                        borderRadius: '50% 50% 0 0 / 25% 25% 0 0',
                        marginBottom: '20px',
                      }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/8 transition-colors duration-700" />
                    </div>
                    <span
                      className="font-body text-burgundy/60 uppercase tracking-[0.25em]"
                      style={{ fontSize: '10px', display: 'block', marginBottom: '6px' }}
                    >
                      {product.subtitle}
                    </span>
                    <h3
                      className="font-heading text-charcoal group-hover:text-burgundy transition-colors duration-400"
                      style={{ fontSize: '22px', lineHeight: '1.15', marginBottom: '4px' }}
                    >
                      {product.name}
                    </h3>
                    <p
                      className="font-body text-charcoal-light"
                      style={{ fontSize: '13px' }}
                    >
                      {product.price}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div
          className="bg-vanilla flex items-center justify-center"
          style={{ minHeight: '100vh' }}
        >
          <span className="font-heading text-burgundy/40 italic" style={{ fontSize: '24px' }}>
            Loading collections…
          </span>
        </div>
      }
    >
      <CollectionsContent />
    </Suspense>
  );
}

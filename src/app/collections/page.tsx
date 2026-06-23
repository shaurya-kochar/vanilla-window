'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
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
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-vanilla">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase }}
          >
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              Our Collections
            </span>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[0.95] mb-6">
              A Gallery of<br />
              <span className="italic text-burgundy">Edible Art</span>
            </h1>
            <p className="font-body text-base text-charcoal-light max-w-lg mx-auto">
              Every creation is handcrafted with intention — browse our 
              collections and discover the artistry within.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-vanilla border-y border-beige-dark/30">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-center gap-6 md:gap-10 py-6 overflow-x-auto">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`font-body text-xs uppercase tracking-[0.2em] whitespace-nowrap pb-1 transition-colors duration-400 border-b-[1px] ${
                  activeFilter === filter.value
                    ? 'text-burgundy border-burgundy'
                    : 'text-charcoal-light border-transparent hover:text-burgundy'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 md:py-28 bg-vanilla">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: luxuryEase }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: luxuryEase }}
                >
                  <Link href={`/collections/${product.slug}`} className="group block">
                    {/* Arch-shaped image */}
                    <div
                      className="relative aspect-[3/4] overflow-hidden mb-5"
                      style={{ borderRadius: '50% 50% 0 0 / 25% 25% 0 0' }}
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-700" />
                    </div>
                    <span className="font-body text-[10px] uppercase tracking-[0.25em] text-burgundy/60 mb-1 block">
                      {product.subtitle}
                    </span>
                    <h3 className="font-heading text-xl text-charcoal group-hover:text-burgundy transition-colors duration-400 mb-1">
                      {product.name}
                    </h3>
                    <p className="font-body text-sm text-charcoal-light">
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
    <Suspense fallback={
      <div className="min-h-screen bg-vanilla flex items-center justify-center">
        <span className="font-heading text-2xl text-burgundy/50 italic">Loading collections...</span>
      </div>
    }>
      <CollectionsContent />
    </Suspense>
  );
}

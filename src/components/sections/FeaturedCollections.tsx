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
    <section className="py-28 md:py-40 bg-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <SectionReveal>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              Our Collections
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.1] mb-6"
          >
            Curated <span className="italic text-burgundy">Creations</span>
          </EditorialHeading>
          <SectionReveal>
            <p className="font-body text-base text-charcoal-light max-w-lg mx-auto">
              Each collection tells a story — discover our world of handcrafted 
              luxury through four carefully curated ranges.
            </p>
          </SectionReveal>
        </div>

        {/* Collections Grid — Editorial Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collections.map((collection, index) => (
            <SectionReveal key={collection.slug} delay={index * 0.15}>
              <Link href={`/collections?category=${collection.slug}`}>
                <motion.div
                  className="group relative cursor-pointer"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.6, ease: luxuryEase }}
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden mb-6">
                    <Image
                      src={collection.image}
                      alt={collection.name}
                      fill
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-700" />
                  </div>

                  {/* Text */}
                  <div>
                    <span className="font-body text-[10px] uppercase tracking-[0.3em] text-burgundy/60 mb-2 block">
                      {collection.tagline}
                    </span>
                    <h3 className="font-heading text-2xl md:text-3xl text-charcoal mb-2 group-hover:text-burgundy transition-colors duration-500">
                      {collection.name}
                    </h3>
                    <p className="font-body text-sm text-charcoal-light leading-relaxed max-w-md">
                      {collection.description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-burgundy">
                      <span className="font-body text-xs uppercase tracking-[0.15em]">
                        Explore
                      </span>
                      <motion.span
                        className="inline-block"
                        initial={{ x: 0 }}
                        whileHover={{ x: 4 }}
                      >
                        →
                      </motion.span>
                    </div>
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

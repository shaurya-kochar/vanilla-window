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
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-vanilla">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase }}
          >
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              The Journal
            </span>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[0.95] mb-6">
              Stories of <span className="italic text-burgundy">Craft</span>
            </h1>
            <p className="font-body text-base text-charcoal-light max-w-lg mx-auto">
              Behind every creation lies a story — of ingredients, technique, 
              and the relentless pursuit of perfection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="pb-20 bg-vanilla">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <SectionReveal>
            <Link href={`/journal/${featured.slug}`} className="group block">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <span className="font-body text-[10px] uppercase tracking-[0.25em] text-burgundy/60 mb-3 block">
                    Featured · {featured.category} · {featured.readTime}
                  </span>
                  <h2 className="font-heading text-3xl md:text-4xl text-charcoal group-hover:text-burgundy transition-colors duration-400 mb-3">
                    {featured.title}
                  </h2>
                  <p className="font-accent text-lg text-charcoal-light italic mb-4">
                    {featured.subtitle}
                  </p>
                  <div className="luxury-separator mb-4" />
                  <p className="font-body text-base text-charcoal-light leading-relaxed mb-6">
                    {featured.excerpt}
                  </p>
                  <span className="font-body text-xs uppercase tracking-[0.15em] text-burgundy">
                    Read Article →
                  </span>
                </div>
              </div>
            </Link>
          </SectionReveal>
        </div>
      </section>

      {/* Article Grid */}
      <section className="py-20 md:py-28 bg-beige">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
            {rest.map((article, index) => (
              <SectionReveal key={article.slug} delay={index * 0.15}>
                <Link href={`/journal/${article.slug}`} className="group block">
                  <div className="relative aspect-[3/4] overflow-hidden mb-5">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <span className="font-body text-[10px] uppercase tracking-[0.25em] text-burgundy/60 mb-2 block">
                    {article.category} · {article.readTime}
                  </span>
                  <h3 className="font-heading text-xl text-charcoal group-hover:text-burgundy transition-colors duration-400 mb-2">
                    {article.title}
                  </h3>
                  <p className="font-body text-sm text-charcoal-light leading-relaxed">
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

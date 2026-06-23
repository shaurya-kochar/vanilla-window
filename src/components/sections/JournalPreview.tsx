'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { articles } from '@/data/journal';

export default function JournalPreview() {
  const featured = articles.slice(0, 3);

  return (
    <section className="py-28 md:py-40 bg-vanilla">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <SectionReveal>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              From Our Journal
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.1]"
          >
            Stories &amp; <span className="italic text-burgundy">Craft</span>
          </EditorialHeading>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {featured.map((article, index) => (
            <SectionReveal key={article.slug} delay={index * 0.15}>
              <Link href={`/journal/${article.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden mb-6">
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
                <h3 className="font-heading text-2xl text-charcoal group-hover:text-burgundy transition-colors duration-400 mb-2">
                  {article.title}
                </h3>
                <p className="font-body text-sm text-charcoal-light leading-relaxed">
                  {article.excerpt.substring(0, 120)}…
                </p>
              </Link>
            </SectionReveal>
          ))}
        </div>

        {/* View All */}
        <SectionReveal>
          <div className="text-center mt-16">
            <Link
              href="/journal"
              className="inline-flex items-center px-10 py-4 border border-burgundy text-burgundy font-body text-xs uppercase tracking-[0.2em] hover:bg-burgundy hover:text-vanilla transition-colors duration-500"
            >
              Read the Journal
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

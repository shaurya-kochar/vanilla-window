'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { articles } from '@/data/journal';

export default function JournalPreview() {
  const featured = articles.slice(0, 3);

  return (
    <section className="section-spacing bg-vanilla">
      <div className="site-container">

        {/* ── Section Header ───────────────── */}
        <div className="text-center" style={{ marginBottom: '80px' }}>
          <SectionReveal>
            <span className="section-label" style={{ display: 'block' }}>
              From Our Journal
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="font-heading text-charcoal"
            style={{ fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: '1.05' }}
          >
            Stories &amp; <em className="text-burgundy">Craft</em>
          </EditorialHeading>
        </div>

        {/* ── Articles Grid ────────────────── */}
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: '40px' }}
        >
          {featured.map((article, index) => (
            <SectionReveal key={article.slug} delay={index * 0.12}>
              <Link href={`/journal/${article.slug}`} className="group block">
                {/* Image */}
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
                  {article.excerpt.substring(0, 110)}…
                </p>
              </Link>
            </SectionReveal>
          ))}
        </div>

        {/* ── View All ─────────────────────── */}
        <SectionReveal>
          <div className="text-center" style={{ marginTop: '64px' }}>
            <Link
              href="/journal"
              className="inline-flex items-center font-body text-burgundy border border-burgundy hover:bg-burgundy hover:text-vanilla transition-colors duration-500 uppercase tracking-[0.2em]"
              style={{ fontSize: '11px', padding: '14px 36px' }}
            >
              Read the Journal
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import { getArticleBySlug, articles } from '@/data/journal';
import { luxuryEase } from '@/lib/animations';

export default function JournalArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-vanilla flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="font-heading text-4xl text-charcoal mb-4">
            Article Not Found
          </h1>
          <Link
            href="/journal"
            className="inline-flex px-8 py-3 bg-burgundy text-vanilla font-body text-xs uppercase tracking-[0.2em]"
          >
            Back to Journal
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const paragraphs = article.content.split('\n\n');

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-8 md:pt-40 md:pb-12 bg-vanilla">
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase }}
          >
            <span className="font-body text-[10px] uppercase tracking-[0.25em] text-burgundy/60 mb-4 block">
              {article.category} · {article.date} · {article.readTime}
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.05] mb-4">
              {article.title}
            </h1>
            <p className="font-accent text-lg md:text-xl text-charcoal-light italic">
              {article.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="pb-16 bg-vanilla">
        <div className="max-w-5xl mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: luxuryEase }}
          >
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 1024px"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 md:py-24 bg-vanilla">
        <div className="max-w-2xl mx-auto px-6 md:px-12">
          <SectionReveal>
            <div className="space-y-6">
              {paragraphs.map((paragraph, i) => {
                // Make the first paragraph or certain paragraphs stand out as pull quotes
                if (i === 0) {
                  return (
                    <p
                      key={i}
                      className="font-heading text-xl md:text-2xl text-charcoal leading-relaxed first-letter:text-5xl first-letter:font-heading first-letter:text-burgundy first-letter:float-left first-letter:mr-3 first-letter:mt-1"
                    >
                      {paragraph}
                    </p>
                  );
                }
                if (i === Math.floor(paragraphs.length / 2)) {
                  return (
                    <blockquote
                      key={i}
                      className="border-l-2 border-burgundy pl-8 py-4 my-10"
                    >
                      <p className="font-heading text-xl text-burgundy italic leading-relaxed">
                        {paragraph}
                      </p>
                    </blockquote>
                  );
                }
                return (
                  <p
                    key={i}
                    className="font-body text-base text-charcoal-light leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-20 md:py-28 bg-beige">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <SectionReveal>
              <div className="text-center mb-14">
                <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
                  Continue Reading
                </span>
                <h2 className="font-heading text-3xl md:text-4xl text-charcoal">
                  More from the <span className="italic text-burgundy">Journal</span>
                </h2>
              </div>
            </SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14 max-w-4xl mx-auto">
              {relatedArticles.map((ra) => (
                <SectionReveal key={ra.slug}>
                  <Link href={`/journal/${ra.slug}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden mb-5">
                      <Image
                        src={ra.image}
                        alt={ra.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                    <span className="font-body text-[10px] uppercase tracking-[0.25em] text-burgundy/60 mb-2 block">
                      {ra.category} · {ra.readTime}
                    </span>
                    <h3 className="font-heading text-xl text-charcoal group-hover:text-burgundy transition-colors duration-400">
                      {ra.title}
                    </h3>
                  </Link>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

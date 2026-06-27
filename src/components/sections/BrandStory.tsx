'use client';

import Image from 'next/image';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';

export default function BrandStory() {
  return (
    <section className="section-spacing bg-vanilla">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: '80px' }}>

          {/* ── Image ─────────────────────────── */}
          <SectionReveal>
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: '4/5', borderRadius: '50% 50% 0 0 / 25% 25% 0 0' }}
            >
              <Image
                src="/images/about-founder.png"
                alt="Artisan pastry chef carefully decorating a cake"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Decorative arch overlay */}
              <div
                className="absolute inset-x-8 bottom-0 pointer-events-none"
                style={{
                  height: '65%',
                  border: '1.5px solid rgba(141,45,50,0.15)',
                  borderBottom: 'none',
                  borderRadius: '50% 50% 0 0 / 35% 35% 0 0',
                }}
              />
            </div>
          </SectionReveal>

          {/* ── Content ────────────────────────── */}
          <div>
            <SectionReveal>
              <span className="section-label">Our Philosophy</span>
            </SectionReveal>

            <EditorialHeading
              as="h2"
              className="font-heading text-charcoal leading-[1.05] mb-8"
              style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}
            >
              The Art of<br />
              <em className="text-burgundy">Patisserie</em>
            </EditorialHeading>

            <SectionReveal>
              <div className="luxury-separator mb-8" />
            </SectionReveal>

            <SectionReveal>
              <p
                className="font-body text-charcoal-light leading-[1.85]"
                style={{ fontSize: '15px', marginBottom: '20px', maxWidth: '480px' }}
              >
                At Vanilla Window, we believe that dessert is not merely something
                to be eaten — it is something to be experienced. Every creation that
                leaves our atelier is the result of hours of patient craftsmanship,
                the finest ingredients sourced from around the world, and an
                unwavering commitment to beauty.
              </p>
            </SectionReveal>

            <SectionReveal>
              <p
                className="font-body text-charcoal-light leading-[1.85]"
                style={{ fontSize: '15px', maxWidth: '480px', marginBottom: '48px' }}
              >
                We don&apos;t bake cakes. We compose experiences. Each layer, each
                texture, each carefully placed garnish tells a story — of tradition,
                of innovation, of celebration.
              </p>
            </SectionReveal>

            <SectionReveal>
              <div className="flex items-start" style={{ gap: '48px' }}>
                {[
                  { word: 'Art', desc: 'in every detail' },
                  { word: 'Craft', desc: 'in every layer' },
                  { word: 'Joy', desc: 'in every bite' },
                ].map((item) => (
                  <div key={item.word}>
                    <span
                      className="font-heading text-burgundy block"
                      style={{ fontSize: '28px', marginBottom: '4px' }}
                    >
                      {item.word}
                    </span>
                    <span
                      className="font-body text-charcoal-light uppercase tracking-widest"
                      style={{ fontSize: '10px' }}
                    >
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

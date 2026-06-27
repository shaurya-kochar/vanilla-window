'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { luxuryEaseSlow } from '@/lib/animations';

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────── */}
      <section className="relative bg-vanilla" style={{ minHeight: '70vh', display: 'flex', alignItems: 'flex-end' }}>
        <div className="absolute inset-0">
          <Image
            src="/images/about-founder.png"
            alt="Our atelier"
            fill
            className="object-cover"
            style={{ opacity: 0.25 }}
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to top, var(--color-vanilla) 25%, rgba(255,244,223,0.5) 60%, transparent 100%)'
          }} />
        </div>
        <div className="site-container relative z-10 w-full" style={{ paddingBottom: '96px', paddingTop: '160px' }}>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxuryEaseSlow }}
          >
            <span className="section-label">Our Story</span>
            <h1
              className="font-heading text-charcoal"
              style={{ fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: '0.92', marginTop: '12px' }}
            >
              A Window into<br />
              <em className="text-burgundy">Extraordinary</em>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── Founder Story ────────────────────── */}
      <section className="section-spacing bg-vanilla">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: '80px' }}>
            <SectionReveal>
              <div
                className="relative overflow-hidden"
                style={{ aspectRatio: '3/4', borderRadius: '50% 50% 0 0 / 25% 25% 0 0' }}
              >
                <Image
                  src="/images/about-founder.png"
                  alt="The founder at work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </SectionReveal>

            <div>
              <SectionReveal>
                <span className="section-label">The Beginning</span>
              </SectionReveal>
              <EditorialHeading
                as="h2"
                style={{ fontSize: 'clamp(32px, 3.5vw, 52px)', lineHeight: '1.08', marginBottom: '32px' }}
              >
                Born from a Love of<br />
                <em className="text-burgundy">Beautiful Things</em>
              </EditorialHeading>
              <SectionReveal>
                <div className="luxury-separator" style={{ marginBottom: '32px' }} />
                {[
                  'Vanilla Window was born from a singular belief: that a dessert can be more than something sweet. It can be a moment of beauty, a gesture of love, a work of art that speaks before it is tasted.',
                  'Our founder trained under some of the world\'s most renowned pâtissiers in Paris and Tokyo, studying not just technique but philosophy — the idea that food, at its finest, is an expression of culture, season, and emotion.',
                  'What began as a small atelier has grown into a destination for those who seek the extraordinary. But our scale has never changed our ethos: every creation is still made by hand, one at a time, with the same care as the very first cake that left our window.',
                ].map((para, i) => (
                  <p
                    key={i}
                    className="font-body text-charcoal-light leading-[1.85]"
                    style={{ fontSize: '15px', maxWidth: '480px', marginBottom: i < 2 ? '20px' : '0' }}
                  >
                    {para}
                  </p>
                ))}
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Philosophy ───────────────────────── */}
      <section className="section-spacing bg-beige">
        <div className="site-container">
          <div style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'center' }}>
            <SectionReveal>
              <span className="section-label" style={{ display: 'block' }}>Our Philosophy</span>
            </SectionReveal>
            <EditorialHeading
              as="h2"
              style={{ fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: '1.2', marginBottom: '64px' }}
            >
              We believe the finest desserts are not made —<br />
              <em className="text-burgundy">they are composed.</em>
            </EditorialHeading>
            <SectionReveal>
              <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '48px' }}>
                {[
                  { title: 'Intention', text: 'Nothing in a Vanilla Window creation exists by accident. Every element — from the choice of butter to the angle of a sugar petal — is deliberate.' },
                  { title: 'Integrity', text: 'We never compromise on ingredients, technique, or time. If a process takes forty hours, we give it forty hours. There are no shortcuts to excellence.' },
                  { title: 'Emotion', text: 'A cake is not just a dessert. It is the centrepiece of your most important moments. We create with the weight of that responsibility — and the joy of it.' },
                ].map((item) => (
                  <div key={item.title} className="text-center">
                    <h3
                      className="font-heading text-burgundy"
                      style={{ fontSize: '28px', marginBottom: '12px' }}
                    >
                      {item.title}
                    </h3>
                    <div className="luxury-separator mx-auto" style={{ marginBottom: '16px' }} />
                    <p
                      className="font-body text-charcoal-light leading-[1.8]"
                      style={{ fontSize: '14px' }}
                    >
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── Craftsmanship ────────────────────── */}
      <section className="section-spacing bg-vanilla">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: '80px' }}>
            <div className="order-2 lg:order-1">
              <SectionReveal>
                <span className="section-label">Craftsmanship</span>
              </SectionReveal>
              <EditorialHeading
                as="h2"
                style={{ fontSize: 'clamp(32px, 3.5vw, 52px)', lineHeight: '1.08', marginBottom: '32px' }}
              >
                Mastery in Every<br />
                <em className="text-burgundy">Detail</em>
              </EditorialHeading>
              <SectionReveal>
                <div className="luxury-separator" style={{ marginBottom: '32px' }} />
                {[
                  'Our atelier operates at the intersection of tradition and innovation. Classical French techniques form our foundation — lamination, tempering, sugar work — while contemporary methods allow us to push the boundaries of what pastry can be.',
                  'We source ingredients with the same rigour a jeweller sources gemstones: Valrhona chocolate from France, vanilla from Madagascar, butter from Normandy. Each ingredient earns its place.',
                  'The result is not just a cake or a pastry. It is a sensory experience — designed to be seen, smelled, touched, and finally, slowly, savoured.',
                ].map((para, i) => (
                  <p
                    key={i}
                    className="font-body text-charcoal-light leading-[1.85]"
                    style={{ fontSize: '15px', maxWidth: '480px', marginBottom: i < 2 ? '20px' : '0' }}
                  >
                    {para}
                  </p>
                ))}
              </SectionReveal>
            </div>

            <SectionReveal className="order-1 lg:order-2">
              <div className="relative overflow-hidden" style={{ aspectRatio: '1' }}>
                <Image
                  src="/images/craftsmanship-ingredients.png"
                  alt="Premium baking ingredients"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* ── Timeline ─────────────────────────── */}
      <section className="section-spacing bg-beige">
        <div className="site-container">
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <div className="text-center" style={{ marginBottom: '64px' }}>
              <SectionReveal>
                <span className="section-label" style={{ display: 'block' }}>Our Journey</span>
              </SectionReveal>
              <EditorialHeading
                as="h2"
                style={{ fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: '1.1' }}
              >
                Moments that <em className="text-burgundy">Defined Us</em>
              </EditorialHeading>
            </div>

            <SectionReveal>
              <div className="flex flex-col" style={{ gap: '0' }}>
                {[
                  { year: '2018', event: 'The first Vanilla Window creation — a three-tier rose cake — leaves our kitchen.' },
                  { year: '2019', event: 'Our atelier opens its doors, welcoming guests into the world of artisanal patisserie.' },
                  { year: '2021', event: 'We launch our Seasonal Collection, celebrating nature\'s finest ingredients year-round.' },
                  { year: '2023', event: 'Vanilla Window is recognised as one of the finest luxury patisseries in the country.' },
                  { year: '2025', event: 'We expand our bespoke celebrations service, creating custom masterpieces for life\'s greatest moments.' },
                ].map((milestone, i, arr) => (
                  <div
                    key={milestone.year}
                    className="flex items-start"
                    style={{
                      gap: '40px',
                      paddingLeft: '32px',
                      paddingTop: i === 0 ? '0' : '32px',
                      paddingBottom: i === arr.length - 1 ? '0' : '32px',
                      borderLeft: '1px solid rgba(141,45,50,0.2)',
                    }}
                  >
                    <span
                      className="font-heading text-burgundy flex-shrink-0"
                      style={{ fontSize: '22px', minWidth: '52px' }}
                    >
                      {milestone.year}
                    </span>
                    <p
                      className="font-body text-charcoal-light leading-[1.8]"
                      style={{ fontSize: '15px' }}
                    >
                      {milestone.event}
                    </p>
                  </div>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}

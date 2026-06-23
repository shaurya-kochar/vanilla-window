'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { luxuryEaseSlow } from '@/lib/animations';

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end bg-vanilla">
        <div className="absolute inset-0">
          <Image
            src="/images/about-founder.png"
            alt="Our atelier"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vanilla via-vanilla/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-20 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: luxuryEaseSlow }}
          >
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              Our Story
            </span>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[0.95]">
              A Window into<br />
              <span className="italic text-burgundy">Extraordinary</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="py-28 md:py-40 bg-vanilla">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <SectionReveal>
              <div
                className="relative aspect-[3/4] overflow-hidden"
                style={{ borderRadius: '50% 50% 0 0 / 25% 25% 0 0' }}
              >
                <Image
                  src="/images/about-founder.png"
                  alt="The founder at work"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </SectionReveal>

            <div>
              <SectionReveal>
                <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
                  The Beginning
                </span>
              </SectionReveal>
              <EditorialHeading
                as="h2"
                className="text-3xl md:text-4xl lg:text-5xl text-charcoal leading-[1.1] mb-8"
              >
                Born from a Love of<br />
                <span className="italic text-burgundy">Beautiful Things</span>
              </EditorialHeading>
              <SectionReveal>
                <div className="luxury-separator mb-8" />
                <p className="font-body text-base text-charcoal-light leading-relaxed mb-6">
                  Vanilla Window was born from a singular belief: that a dessert can be 
                  more than something sweet. It can be a moment of beauty, a gesture of 
                  love, a work of art that speaks before it is tasted.
                </p>
                <p className="font-body text-base text-charcoal-light leading-relaxed mb-6">
                  Our founder trained under some of the world&apos;s most renowned pâtissiers 
                  in Paris and Tokyo, studying not just technique but philosophy — the idea 
                  that food, at its finest, is an expression of culture, season, and emotion.
                </p>
                <p className="font-body text-base text-charcoal-light leading-relaxed">
                  What began as a small atelier has grown into a destination for those who 
                  seek the extraordinary. But our scale has never changed our ethos: every 
                  creation is still made by hand, one at a time, with the same care as the 
                  very first cake that left our window.
                </p>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-28 md:py-40 bg-beige">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <SectionReveal>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              Our Philosophy
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="text-3xl md:text-4xl lg:text-5xl text-charcoal leading-[1.2] mb-12"
          >
            We believe that the finest desserts are not made —<br />
            <span className="italic text-burgundy">they are composed.</span>
          </EditorialHeading>
          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
              {[
                {
                  title: 'Intention',
                  text: 'Nothing in a Vanilla Window creation exists by accident. Every element — from the choice of butter to the angle of a sugar petal — is deliberate.',
                },
                {
                  title: 'Integrity',
                  text: 'We never compromise on ingredients, technique, or time. If a process takes forty hours, we give it forty hours. There are no shortcuts to excellence.',
                },
                {
                  title: 'Emotion',
                  text: 'A cake is not just a dessert. It is the centrepiece of your most important moments. We create with the weight of that responsibility — and the joy of it.',
                },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="font-heading text-2xl text-burgundy mb-4">
                    {item.title}
                  </h3>
                  <div className="luxury-separator mx-auto mb-4" />
                  <p className="font-body text-sm text-charcoal-light leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="py-28 md:py-40 bg-vanilla">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="order-2 lg:order-1">
              <SectionReveal>
                <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
                  Craftsmanship
                </span>
              </SectionReveal>
              <EditorialHeading
                as="h2"
                className="text-3xl md:text-4xl lg:text-5xl text-charcoal leading-[1.1] mb-8"
              >
                Mastery in Every<br />
                <span className="italic text-burgundy">Detail</span>
              </EditorialHeading>
              <SectionReveal>
                <div className="luxury-separator mb-8" />
                <p className="font-body text-base text-charcoal-light leading-relaxed mb-6">
                  Our atelier operates at the intersection of tradition and innovation. 
                  Classical French techniques form our foundation — lamination, tempering, 
                  sugar work — while contemporary methods allow us to push the boundaries 
                  of what pastry can be.
                </p>
                <p className="font-body text-base text-charcoal-light leading-relaxed mb-6">
                  We source ingredients with the same rigour a jeweller sources gemstones: 
                  Valrhona chocolate from France, vanilla from Madagascar, butter from 
                  Normandy, seasonal fruits from organic farms. Each ingredient earns its 
                  place.
                </p>
                <p className="font-body text-base text-charcoal-light leading-relaxed">
                  The result is not just a cake or a pastry. It is a sensory experience — 
                  designed to be seen, smelled, touched, and finally, slowly, savoured.
                </p>
              </SectionReveal>
            </div>

            <SectionReveal className="order-1 lg:order-2">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/images/craftsmanship-ingredients.png"
                  alt="Premium baking ingredients"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Timeline / Milestones */}
      <section className="py-28 md:py-40 bg-beige">
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <SectionReveal>
              <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
                Our Journey
              </span>
            </SectionReveal>
            <EditorialHeading
              as="h2"
              className="text-3xl md:text-4xl text-charcoal leading-[1.1]"
            >
              Moments that <span className="italic text-burgundy">Defined Us</span>
            </EditorialHeading>
          </div>

          <SectionReveal>
            <div className="space-y-12">
              {[
                { year: '2018', event: 'The first Vanilla Window creation — a three-tier rose cake — leaves our kitchen.' },
                { year: '2019', event: 'Our atelier opens its doors, welcoming guests into the world of artisanal patisserie.' },
                { year: '2021', event: 'We launch our Seasonal Collection, celebrating nature\'s finest ingredients year-round.' },
                { year: '2023', event: 'Vanilla Window is recognised as one of the finest luxury patisseries in the country.' },
                { year: '2025', event: 'We expand our bespoke celebrations service, creating custom masterpieces for life\'s greatest moments.' },
              ].map((milestone) => (
                <div
                  key={milestone.year}
                  className="flex items-start gap-8 border-l-[1px] border-burgundy/30 pl-8"
                >
                  <span className="font-heading text-2xl text-burgundy min-w-[60px]">
                    {milestone.year}
                  </span>
                  <p className="font-body text-base text-charcoal-light leading-relaxed">
                    {milestone.event}
                  </p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}

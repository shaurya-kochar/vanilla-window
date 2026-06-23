'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { fadeUpStagger } from '@/lib/animations';

export default function BrandStory() {
  return (
    <section className="py-28 md:py-40 bg-vanilla">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <SectionReveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/about-founder.png"
                alt="Artisan pastry chef carefully decorating a cake"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Decorative arch overlay */}
              <div className="absolute bottom-0 left-8 right-8 h-2/3 border-t-[2px] border-x-[2px] border-burgundy/20" style={{
                borderRadius: '50% 50% 0 0 / 30% 30% 0 0',
              }} />
            </div>
          </SectionReveal>

          {/* Content */}
          <div>
            <SectionReveal>
              <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
                Our Philosophy
              </span>
            </SectionReveal>

            <EditorialHeading
              as="h2"
              className="text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.1] mb-8"
            >
              The Art of<br />
              <span className="italic text-burgundy">Patisserie</span>
            </EditorialHeading>

            <SectionReveal>
              <div className="luxury-separator mb-8" />
            </SectionReveal>

            <SectionReveal>
              <motion.p
                variants={fadeUpStagger}
                className="font-body text-base md:text-lg text-charcoal-light leading-relaxed mb-6"
              >
                At Vanilla Window, we believe that dessert is not merely something 
                to be eaten — it is something to be experienced. Every creation that 
                leaves our atelier is the result of hours of patient craftsmanship, 
                the finest ingredients sourced from around the world, and an unwavering 
                commitment to beauty.
              </motion.p>
            </SectionReveal>

            <SectionReveal>
              <motion.p
                variants={fadeUpStagger}
                className="font-body text-base md:text-lg text-charcoal-light leading-relaxed mb-8"
              >
                We don&apos;t bake cakes. We compose experiences. Each layer, each 
                texture, each carefully placed garnish tells a story — of tradition, 
                of innovation, of celebration.
              </motion.p>
            </SectionReveal>

            <SectionReveal>
              <div className="flex items-center gap-12 mt-10">
                {[
                  { number: 'Art', desc: 'in every detail' },
                  { number: 'Craft', desc: 'in every layer' },
                  { number: 'Joy', desc: 'in every bite' },
                ].map((item) => (
                  <div key={item.number} className="text-center">
                    <span className="font-heading text-2xl md:text-3xl text-burgundy block mb-1">
                      {item.number}
                    </span>
                    <span className="font-body text-xs text-charcoal-light uppercase tracking-widest">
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

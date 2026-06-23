'use client';

import Image from 'next/image';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';

const pillars = [
  {
    title: 'Finest Ingredients',
    description:
      'We source our vanilla from Madagascar, our chocolate from Valrhona, our butter from French dairies, and our eggs from organic farms. Every ingredient is chosen with intention.',
    image: '/images/craftsmanship-ingredients.png',
  },
  {
    title: 'Artisan Techniques',
    description:
      'Our pastry chefs train in classical French techniques — from tempering chocolate to pulling sugar — combined with contemporary innovation. Every technique serves the final experience.',
    image: '/images/journal-article.png',
  },
  {
    title: 'Handcrafted with Care',
    description:
      'No two Vanilla Window creations are identical. Each cake, each pastry, each sugar flower is made by hand — never mass-produced, never rushed, always extraordinary.',
    image: '/images/about-founder.png',
  },
];

export default function Craftsmanship() {
  return (
    <section className="py-28 md:py-40 bg-vanilla">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <SectionReveal>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              Our Craft
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.1] mb-6"
          >
            The Pursuit of <span className="italic text-burgundy">Perfection</span>
          </EditorialHeading>
        </div>

        {/* Craftsmanship Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {pillars.map((pillar, index) => (
            <SectionReveal key={pillar.title} delay={index * 0.2}>
              <div className="text-center">
                {/* Image in arch shape */}
                <div
                  className="relative w-full aspect-[3/4] overflow-hidden mb-8 mx-auto max-w-xs"
                  style={{
                    borderRadius: '50% 50% 0 0 / 30% 30% 0 0',
                  }}
                >
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="font-heading text-2xl text-charcoal mb-3">
                  {pillar.title}
                </h3>
                <div className="luxury-separator mx-auto mb-4" />
                <p className="font-body text-sm text-charcoal-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';

const pillars = [
  {
    title: 'Finest Ingredients',
    description:
      'We source our vanilla from Madagascar, chocolate from Valrhona, butter from French dairies, and eggs from organic farms. Every ingredient is chosen with intention.',
    image: '/images/craftsmanship-ingredients.png',
  },
  {
    title: 'Artisan Techniques',
    description:
      'Our pastry chefs train in classical French techniques — tempering, lamination, pulled sugar — combined with contemporary innovation.',
    image: '/images/journal-article.png',
  },
  {
    title: 'Handcrafted with Care',
    description:
      'No two Vanilla Window creations are identical. Each cake, each pastry, each sugar flower is made by hand — never rushed, always extraordinary.',
    image: '/images/about-founder.png',
  },
];

export default function Craftsmanship() {
  return (
    <section className="section-spacing bg-vanilla">
      <div className="site-container">

        {/* ── Section Header ───────────────── */}
        <div className="text-center" style={{ marginBottom: '80px' }}>
          <SectionReveal>
            <span className="section-label" style={{ display: 'block' }}>
              Our Craft
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="font-heading text-charcoal"
            style={{ fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: '1.05' }}
          >
            The Pursuit of <em className="text-burgundy">Perfection</em>
          </EditorialHeading>
        </div>

        {/* ── Pillars Grid ─────────────────── */}
        <div
          className="grid grid-cols-1 md:grid-cols-3"
          style={{ gap: '48px' }}
        >
          {pillars.map((pillar, index) => (
            <SectionReveal key={pillar.title} delay={index * 0.18}>
              <div className="flex flex-col items-center text-center">
                {/* Arch-shaped image */}
                <div
                  className="relative overflow-hidden w-full mx-auto"
                  style={{
                    aspectRatio: '3/4',
                    maxWidth: '240px',
                    borderRadius: '50% 50% 0 0 / 25% 25% 0 0',
                    marginBottom: '32px',
                  }}
                >
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 80vw, 33vw"
                  />
                </div>
                <h3
                  className="font-heading text-charcoal"
                  style={{ fontSize: '24px', marginBottom: '12px' }}
                >
                  {pillar.title}
                </h3>
                <div className="luxury-separator mx-auto" style={{ marginBottom: '16px' }} />
                <p
                  className="font-body text-charcoal-light leading-[1.8]"
                  style={{ fontSize: '14px', maxWidth: '260px' }}
                >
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

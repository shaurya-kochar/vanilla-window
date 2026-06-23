'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';

const occasions = [
  {
    title: 'Weddings',
    description:
      'Your wedding cake should be as extraordinary as the moment itself. We design bespoke multi-tier masterpieces that become the centrepiece of your celebration.',
    image: '/images/occasion-wedding.png',
  },
  {
    title: 'Birthdays',
    description:
      'From milestone celebrations to intimate gatherings, our birthday cakes transform any age into an occasion worth savouring.',
    image: '/images/collection-celebration.png',
  },
  {
    title: 'Corporate Gifting',
    description:
      'Elevate your corporate relationships with luxury pastry boxes, branded confections, and bespoke gift collections that leave lasting impressions.',
    image: '/images/collection-pastries.png',
  },
  {
    title: 'Luxury Events',
    description:
      'From intimate dinner parties to grand galas, we create dessert experiences that complement the most exclusive events.',
    image: '/images/collection-seasonal.png',
  },
];

export default function Occasions() {
  return (
    <section className="py-28 md:py-40 bg-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20">
          <SectionReveal>
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              For Every Moment
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.1] mb-6"
          >
            Occasions Worth <span className="italic text-burgundy">Celebrating</span>
          </EditorialHeading>
        </div>

        {/* Occasions — Alternating Layout */}
        <div className="space-y-20 md:space-y-32">
          {occasions.map((occasion, index) => (
            <SectionReveal key={occasion.title}>
              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center ${
                  index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={occasion.image}
                    alt={occasion.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'md:pr-8' : 'md:pl-8'}>
                  <span className="font-body text-[10px] uppercase tracking-[0.3em] text-burgundy/60 mb-3 block">
                    0{index + 1}
                  </span>
                  <h3 className="font-heading text-3xl md:text-4xl text-charcoal mb-4">
                    {occasion.title}
                  </h3>
                  <div className="luxury-separator mb-6" />
                  <p className="font-body text-base text-charcoal-light leading-relaxed mb-6">
                    {occasion.description}
                  </p>
                  <Link
                    href="/celebrations"
                    className="inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.15em] text-burgundy hover:text-burgundy-dark transition-colors"
                  >
                    Enquire Now <span>→</span>
                  </Link>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

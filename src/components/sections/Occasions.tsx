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
    <section className="section-spacing bg-beige">
      <div className="site-container">

        {/* ── Section Header ───────────────── */}
        <div className="text-center" style={{ marginBottom: '80px' }}>
          <SectionReveal>
            <span className="section-label" style={{ display: 'block' }}>
              For Every Moment
            </span>
          </SectionReveal>
          <EditorialHeading
            as="h2"
            className="font-heading text-charcoal"
            style={{ fontSize: 'clamp(36px, 4vw, 56px)', lineHeight: '1.05' }}
          >
            Occasions Worth <em className="text-burgundy">Celebrating</em>
          </EditorialHeading>
        </div>

        {/* ── Alternating Layout ────────────── */}
        <div className="flex flex-col" style={{ gap: '96px' }}>
          {occasions.map((occasion, index) => (
            <SectionReveal key={occasion.title}>
              <div
                className="grid grid-cols-1 md:grid-cols-2 items-center"
                style={{ gap: '64px' }}
              >
                {/* Image — alternates left/right */}
                <div
                  className={`relative overflow-hidden ${index % 2 === 1 ? 'md:order-2' : ''}`}
                  style={{ aspectRatio: '4/3' }}
                >
                  <Image
                    src={occasion.image}
                    alt={occasion.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                {/* Text */}
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <span
                    className="font-body text-burgundy/50 uppercase tracking-[0.3em]"
                    style={{ fontSize: '10px', display: 'block', marginBottom: '12px' }}
                  >
                    0{index + 1}
                  </span>
                  <h3
                    className="font-heading text-charcoal"
                    style={{ fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: '1.1', marginBottom: '16px' }}
                  >
                    {occasion.title}
                  </h3>
                  <div className="luxury-separator" style={{ marginBottom: '20px' }} />
                  <p
                    className="font-body text-charcoal-light leading-[1.8]"
                    style={{ fontSize: '15px', maxWidth: '420px', marginBottom: '24px' }}
                  >
                    {occasion.description}
                  </p>
                  <Link
                    href="/celebrations"
                    className="inline-flex items-center gap-2 font-body text-burgundy hover:text-burgundy-dark transition-colors duration-400 uppercase tracking-[0.18em]"
                    style={{ fontSize: '11px' }}
                  >
                    Enquire Now <span className="inline-block">→</span>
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

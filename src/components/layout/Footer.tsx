'use client';

import Link from 'next/link';
import Image from 'next/image';
import SectionReveal from '@/components/ui/SectionReveal';

const footerLinks = {
  explore: [
    { href: '/collections', label: 'Collections' },
    { href: '/about', label: 'Our Story' },
    { href: '/celebrations', label: 'Celebrations' },
    { href: '/journal', label: 'Journal' },
  ],
  collections: [
    { href: '/collections?category=celebration-cakes', label: 'Celebration Cakes' },
    { href: '/collections?category=signature-pastries', label: 'Signature Pastries' },
    { href: '/collections?category=seasonal-collection', label: 'Seasonal Collection' },
    { href: '/collections?category=tea-cakes', label: 'Tea Cakes' },
  ],
  connect: [
    { href: '/contact', label: 'Contact' },
    { href: 'https://instagram.com', label: 'Instagram' },
    { href: 'https://pinterest.com', label: 'Pinterest' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-beige">
      <div className="site-container">

        {/* ── Top ─────────────────────────── */}
        <SectionReveal>
          <div
            className="grid grid-cols-1 lg:grid-cols-4"
            style={{
              paddingTop: '80px',
              paddingBottom: '64px',
              gap: '48px',
              borderBottom: '1px solid var(--color-beige-dark)',
              opacity: 0.8,
            }}
          >
            {/* Brand */}
            <div className="lg:col-span-1">
              <Image
                src="/images/logo1.png"
                alt="Vanilla Window"
                width={120}
                height={48}
                className="object-contain mb-4"
                style={{ height: '48px', width: 'auto' }}
              />
              <p
                className="font-accent text-charcoal-light italic"
                style={{ fontSize: '13px', marginBottom: '16px' }}
              >
                Where Art Meets Flavour
              </p>
              <p
                className="font-body text-charcoal-light leading-[1.75]"
                style={{ fontSize: '13px', maxWidth: '220px' }}
              >
                A luxury patisserie where every creation is a work of art —
                handcrafted with the finest ingredients.
              </p>
            </div>

            {/* Explore */}
            <div>
              <h4
                className="font-body text-burgundy uppercase tracking-[0.2em]"
                style={{ fontSize: '10px', marginBottom: '24px' }}
              >
                Explore
              </h4>
              <ul className="flex flex-col" style={{ gap: '12px' }}>
                {footerLinks.explore.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body text-charcoal-light hover:text-burgundy transition-colors duration-300"
                      style={{ fontSize: '13px' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Collections */}
            <div>
              <h4
                className="font-body text-burgundy uppercase tracking-[0.2em]"
                style={{ fontSize: '10px', marginBottom: '24px' }}
              >
                Collections
              </h4>
              <ul className="flex flex-col" style={{ gap: '12px' }}>
                {footerLinks.collections.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body text-charcoal-light hover:text-burgundy transition-colors duration-300"
                      style={{ fontSize: '13px' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4
                className="font-body text-burgundy uppercase tracking-[0.2em]"
                style={{ fontSize: '10px', marginBottom: '24px' }}
              >
                Connect
              </h4>
              <ul className="flex flex-col" style={{ gap: '12px' }}>
                {footerLinks.connect.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body text-charcoal-light hover:text-burgundy transition-colors duration-300"
                      style={{ fontSize: '13px' }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionReveal>

        {/* ── Bottom bar ──────────────────── */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between"
          style={{ paddingTop: '24px', paddingBottom: '32px', gap: '12px' }}
        >
          <p
            className="font-body text-charcoal-light tracking-wide"
            style={{ fontSize: '11px' }}
          >
            © {new Date().getFullYear()} Vanilla Window. All rights reserved.
          </p>
          <div className="flex items-center" style={{ gap: '24px' }}>
            {[{ href: '/privacy', label: 'Privacy Policy' }, { href: '/terms', label: 'Terms' }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-body text-charcoal-light hover:text-burgundy transition-colors duration-300"
                style={{ fontSize: '11px' }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

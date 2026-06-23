'use client';

import Link from 'next/link';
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
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top section */}
        <SectionReveal>
          <div className="pt-20 pb-16 border-b border-beige-dark/50">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
              {/* Brand Column */}
              <div className="lg:col-span-1">
                <h3 className="font-heading text-3xl text-burgundy mb-4">
                  Vanilla Window
                </h3>
                <p className="font-accent text-sm italic text-charcoal-light mb-6">
                  Where Art Meets Flavour
                </p>
                <p className="font-body text-sm text-charcoal-light leading-relaxed max-w-xs">
                  A luxury patisserie where every creation is a work of art — 
                  handcrafted with the finest ingredients and unwavering attention to detail.
                </p>
              </div>

              {/* Explore */}
              <div>
                <h4 className="font-body text-xs uppercase tracking-[0.2em] text-burgundy mb-6">
                  Explore
                </h4>
                <ul className="space-y-3">
                  {footerLinks.explore.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-body text-sm text-charcoal-light hover:text-burgundy transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Collections */}
              <div>
                <h4 className="font-body text-xs uppercase tracking-[0.2em] text-burgundy mb-6">
                  Collections
                </h4>
                <ul className="space-y-3">
                  {footerLinks.collections.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-body text-sm text-charcoal-light hover:text-burgundy transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Connect */}
              <div>
                <h4 className="font-body text-xs uppercase tracking-[0.2em] text-burgundy mb-6">
                  Connect
                </h4>
                <ul className="space-y-3">
                  {footerLinks.connect.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="font-body text-sm text-charcoal-light hover:text-burgundy transition-colors duration-300"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Bottom section */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-charcoal-light tracking-wide">
            © {new Date().getFullYear()} Vanilla Window. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="font-body text-xs text-charcoal-light hover:text-burgundy transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="font-body text-xs text-charcoal-light hover:text-burgundy transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

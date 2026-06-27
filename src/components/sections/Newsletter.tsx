'use client';

import { useState } from 'react';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="section-spacing bg-vanilla">
      <div className="site-container">
        {/* Centred reading column */}
        <div
          className="text-center"
          style={{ maxWidth: '560px', margin: '0 auto' }}
        >
          <SectionReveal>
            <span className="section-label" style={{ display: 'block' }}>
              Stay Connected
            </span>
          </SectionReveal>

          <EditorialHeading
            as="h2"
            className="font-heading text-charcoal"
            style={{ fontSize: 'clamp(30px, 3.5vw, 48px)', lineHeight: '1.1', marginBottom: '20px' }}
          >
            Enter the World of<br />
            <em className="text-burgundy">Vanilla Window</em>
          </EditorialHeading>

          <SectionReveal>
            <p
              className="font-body text-charcoal-light mx-auto"
              style={{ fontSize: '15px', lineHeight: '1.8', marginBottom: '40px', maxWidth: '400px' }}
            >
              Receive curated stories, seasonal collections, and exclusive
              invitations delivered to your inbox.
            </p>
          </SectionReveal>

          <SectionReveal>
            {submitted ? (
              <p className="font-heading text-burgundy italic" style={{ fontSize: '22px' }}>
                Thank you for joining our world.
              </p>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch"
                style={{ gap: '0', maxWidth: '440px', margin: '0 auto' }}
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 font-body text-charcoal bg-transparent placeholder:italic placeholder:text-charcoal-light/40 focus:outline-none transition-colors duration-400"
                  style={{
                    fontSize: '14px',
                    padding: '14px 20px',
                    border: '1px solid var(--color-beige-dark)',
                    borderRight: 'none',
                  }}
                />
                <button
                  type="submit"
                  className="font-body text-vanilla bg-burgundy hover:bg-burgundy-dark transition-colors duration-500 uppercase tracking-[0.2em] whitespace-nowrap"
                  style={{ fontSize: '11px', padding: '14px 28px' }}
                >
                  Subscribe
                </button>
              </form>
            )}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

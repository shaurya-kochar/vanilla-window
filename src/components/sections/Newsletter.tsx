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
    <section className="py-28 md:py-40 bg-vanilla">
      <div className="max-w-2xl mx-auto px-6 md:px-12 text-center">
        <SectionReveal>
          <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
            Stay Connected
          </span>
        </SectionReveal>

        <EditorialHeading
          as="h2"
          className="text-3xl md:text-4xl lg:text-5xl text-charcoal leading-[1.1] mb-6"
        >
          Enter the World of<br />
          <span className="italic text-burgundy">Vanilla Window</span>
        </EditorialHeading>

        <SectionReveal>
          <p className="font-body text-base text-charcoal-light mb-10 max-w-md mx-auto">
            Receive curated stories, seasonal collections, and exclusive 
            invitations delivered to your inbox.
          </p>
        </SectionReveal>

        <SectionReveal>
          {submitted ? (
            <div className="py-4">
              <p className="font-heading text-xl text-burgundy italic">
                Thank you for joining our world.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch gap-4 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-6 py-4 border border-beige-dark bg-transparent font-body text-sm text-charcoal placeholder:text-charcoal-light/50 placeholder:italic focus:border-burgundy outline-none transition-colors duration-400"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-burgundy text-vanilla font-body text-xs uppercase tracking-[0.2em] hover:bg-burgundy-dark transition-colors duration-500 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </SectionReveal>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { luxuryEase } from '@/lib/animations';

const occasionTypes = [
  'Wedding',
  'Birthday',
  'Anniversary',
  'Corporate Event',
  'Private Gathering',
  'Other',
];

const budgetRanges = [
  '₹5,000 – ₹10,000',
  '₹10,000 – ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000+',
  'To be discussed',
];

export default function CelebrationsPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-vanilla text-center" style={{ paddingTop: '160px', paddingBottom: '64px' }}>
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase }}
          >
            <span className="section-label" style={{ display: 'block', marginBottom: '16px' }}>Bespoke Creations</span>
            <h1
              className="font-heading text-charcoal"
              style={{ fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: '0.92', marginBottom: '24px' }}
            >
              Your Celebration,<br />
              <em className="text-burgundy">Our Canvas</em>
            </h1>
            <p
              className="font-body text-charcoal-light mx-auto"
              style={{ fontSize: '15px', lineHeight: '1.8', maxWidth: '440px' }}
            >
              Every milestone deserves a masterpiece. Share your vision with us,
              and we&apos;ll create something extraordinary — crafted exclusively for your moment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="section-spacing bg-beige">
        <div className="site-container">
          <div style={{ maxWidth: '580px', margin: '0 auto' }}>
          {submitted ? (
            <SectionReveal>
              <div className="text-center py-20">
                <span className="font-heading text-6xl text-burgundy/20 block mb-4">
                  ✦
                </span>
                <h2 className="font-heading text-3xl md:text-4xl text-charcoal mb-4">
                  Thank You
                </h2>
                <p className="font-body text-base text-charcoal-light max-w-md mx-auto">
                  Your enquiry has been received. Our team will reach out within 
                  24 hours to begin crafting your bespoke creation.
                </p>
              </div>
            </SectionReveal>
          ) : (
            <SectionReveal>
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="text-center" style={{ marginBottom: '48px' }}>
                  <EditorialHeading
                    as="h2"
                    style={{ fontSize: 'clamp(24px, 2.5vw, 36px)', marginBottom: '16px' }}
                  >
                    Tell Us About Your <em className="text-burgundy">Vision</em>
                  </EditorialHeading>
                  <div className="luxury-separator mx-auto" />
                </div>

                {/* Name */}
                <div>
                  <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    className="luxury-input"
                    placeholder="Full name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    className="luxury-input"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="luxury-input"
                    placeholder="+91"
                  />
                </div>

                {/* Occasion Type */}
                <div>
                  <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                    Occasion
                  </label>
                  <select
                    required
                    className="luxury-input bg-transparent appearance-none cursor-pointer"
                  >
                    <option value="">Select occasion type</option>
                    {occasionTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                    Event Date
                  </label>
                  <input
                    type="date"
                    className="luxury-input"
                  />
                </div>

                {/* Budget */}
                <div>
                  <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                    Budget Range
                  </label>
                  <select
                    className="luxury-input bg-transparent appearance-none cursor-pointer"
                  >
                    <option value="">Select budget range</option>
                    {budgetRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    className="luxury-input"
                    placeholder="Approximate guest count"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                    Your Vision
                  </label>
                  <textarea
                    className="luxury-textarea"
                    placeholder="Describe your dream creation — themes, flavours, colours, inspirations…"
                    rows={5}
                  />
                </div>

                {/* Submit */}
                <div className="text-center" style={{ paddingTop: '16px' }}>
                  <button
                    type="submit"
                    className="inline-flex items-center font-body text-vanilla bg-burgundy hover:bg-burgundy-dark transition-colors duration-500 uppercase tracking-[0.2em]"
                    style={{ fontSize: '11px', padding: '14px 40px' }}
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            </SectionReveal>
          )}
          </div>
        </div>
      </section>
    </>
  );
}

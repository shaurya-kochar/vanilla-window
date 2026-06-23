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
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-vanilla">
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase }}
          >
            <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4 block">
              Bespoke Creations
            </span>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[0.95] mb-6">
              Your Celebration,<br />
              <span className="italic text-burgundy">Our Canvas</span>
            </h1>
            <p className="font-body text-base text-charcoal-light max-w-lg mx-auto">
              Every milestone deserves a masterpiece. Share your vision with us, 
              and we&apos;ll create something extraordinary — crafted exclusively for your moment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 md:py-28 bg-beige">
        <div className="max-w-2xl mx-auto px-6 md:px-12">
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
                <div className="text-center mb-8">
                  <EditorialHeading
                    as="h2"
                    className="text-2xl md:text-3xl text-charcoal mb-2"
                  >
                    Tell Us About Your <span className="italic text-burgundy">Vision</span>
                  </EditorialHeading>
                  <div className="luxury-separator mx-auto mt-4" />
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
                <div className="text-center pt-4">
                  <button
                    type="submit"
                    className="inline-flex items-center px-12 py-4 bg-burgundy text-vanilla font-body text-xs uppercase tracking-[0.2em] hover:bg-burgundy-dark transition-colors duration-500"
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            </SectionReveal>
          )}
        </div>
      </section>
    </>
  );
}

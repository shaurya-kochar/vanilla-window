'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionReveal from '@/components/ui/SectionReveal';
import EditorialHeading from '@/components/ui/EditorialHeading';
import { luxuryEase } from '@/lib/animations';

export default function ContactPage() {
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
              Get in Touch
            </span>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-charcoal leading-[0.95] mb-6">
              We&apos;d Love to<br />
              <span className="italic text-burgundy">Hear from You</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28 bg-vanilla">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Contact Info */}
            <SectionReveal>
              <div>
                <span className="font-body text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-6 block">
                  Visit Our Atelier
                </span>
                <div className="space-y-8">
                  <div>
                    <h3 className="font-heading text-xl text-charcoal mb-2">
                      Address
                    </h3>
                    <p className="font-body text-base text-charcoal-light leading-relaxed">
                      42, The Gallery Quarter<br />
                      Mehrauli, New Delhi 110030<br />
                      India
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-xl text-charcoal mb-2">
                      Hours
                    </h3>
                    <p className="font-body text-base text-charcoal-light leading-relaxed">
                      Tuesday – Sunday<br />
                      10:00 AM – 8:00 PM<br />
                      <span className="text-sm italic">Closed on Mondays</span>
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-xl text-charcoal mb-2">
                      Reach Us
                    </h3>
                    <p className="font-body text-base text-charcoal-light leading-relaxed">
                      hello@vanillawindow.com<br />
                      +91 98765 43210
                    </p>
                  </div>

                  <div>
                    <h3 className="font-heading text-xl text-charcoal mb-2">
                      Follow
                    </h3>
                    <div className="flex items-center gap-6">
                      {['Instagram', 'Pinterest', 'Facebook'].map((social) => (
                        <a
                          key={social}
                          href="#"
                          className="font-body text-sm text-charcoal-light hover:text-burgundy transition-colors duration-300"
                        >
                          {social}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SectionReveal>

            {/* Contact Form */}
            <SectionReveal>
              {submitted ? (
                <div className="text-center py-20">
                  <span className="font-heading text-5xl text-burgundy/20 block mb-4">
                    ✦
                  </span>
                  <h2 className="font-heading text-3xl text-charcoal mb-4">
                    Message Received
                  </h2>
                  <p className="font-body text-base text-charcoal-light">
                    Thank you for reaching out. We&apos;ll respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      className="luxury-input"
                      placeholder="Your full name"
                    />
                  </div>

                  <div>
                    <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="luxury-input"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                      Subject
                    </label>
                    <input
                      type="text"
                      className="luxury-input"
                      placeholder="What is this regarding?"
                    />
                  </div>

                  <div>
                    <label className="font-body text-xs uppercase tracking-[0.15em] text-charcoal-light mb-2 block">
                      Message
                    </label>
                    <textarea
                      required
                      className="luxury-textarea"
                      placeholder="Tell us how we can help…"
                      rows={5}
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center px-10 py-4 bg-burgundy text-vanilla font-body text-xs uppercase tracking-[0.2em] hover:bg-burgundy-dark transition-colors duration-500"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}

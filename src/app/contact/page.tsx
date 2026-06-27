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

  const infoItems = [
    {
      heading: 'Address',
      content: (
        <>
          42, The Gallery Quarter<br />
          Mehrauli, New Delhi 110030<br />
          India
        </>
      ),
    },
    {
      heading: 'Hours',
      content: (
        <>
          Tuesday – Sunday<br />
          10:00 AM – 8:00 PM<br />
          <em className="text-sm">Closed on Mondays</em>
        </>
      ),
    },
    {
      heading: 'Reach Us',
      content: (
        <>
          hello@vanillawindow.com<br />
          +91 98765 43210
        </>
      ),
    },
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────── */}
      <section
        className="bg-vanilla text-center"
        style={{ paddingTop: '160px', paddingBottom: '64px' }}
      >
        <div className="site-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: luxuryEase }}
          >
            <span className="section-label" style={{ display: 'block', marginBottom: '16px' }}>
              Get in Touch
            </span>
            <h1
              className="font-heading text-charcoal"
              style={{ fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: '0.92' }}
            >
              We&apos;d Love to<br />
              <em className="text-burgundy">Hear from You</em>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── Content ──────────────────────────── */}
      <section className="section-spacing bg-vanilla">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2" style={{ gap: '96px' }}>

            {/* Contact Info */}
            <SectionReveal>
              <div>
                <span className="section-label" style={{ marginBottom: '40px', display: 'block' }}>
                  Visit Our Atelier
                </span>
                <div className="flex flex-col" style={{ gap: '40px' }}>
                  {infoItems.map((item) => (
                    <div key={item.heading}>
                      <h3
                        className="font-heading text-charcoal"
                        style={{ fontSize: '22px', marginBottom: '8px' }}
                      >
                        {item.heading}
                      </h3>
                      <p
                        className="font-body text-charcoal-light leading-[1.8]"
                        style={{ fontSize: '14px' }}
                      >
                        {item.content}
                      </p>
                    </div>
                  ))}
                  <div>
                    <h3
                      className="font-heading text-charcoal"
                      style={{ fontSize: '22px', marginBottom: '12px' }}
                    >
                      Follow
                    </h3>
                    <div className="flex items-center" style={{ gap: '24px' }}>
                      {['Instagram', 'Pinterest', 'Facebook'].map((social) => (
                        <a
                          key={social}
                          href="#"
                          className="font-body text-charcoal-light hover:text-burgundy transition-colors duration-300"
                          style={{ fontSize: '14px' }}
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
                <div className="text-center" style={{ paddingTop: '80px' }}>
                  <span
                    className="font-heading text-burgundy/20 block"
                    style={{ fontSize: '64px', marginBottom: '16px' }}
                  >
                    ✦
                  </span>
                  <h2
                    className="font-heading text-charcoal"
                    style={{ fontSize: '36px', marginBottom: '12px' }}
                  >
                    Message Received
                  </h2>
                  <p
                    className="font-body text-charcoal-light"
                    style={{ fontSize: '15px', lineHeight: '1.8' }}
                  >
                    Thank you for reaching out. We&apos;ll respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col" style={{ gap: '32px' }}>
                  {[
                    { label: 'Name', type: 'text', placeholder: 'Your full name', required: true },
                    { label: 'Email', type: 'email', placeholder: 'your@email.com', required: true },
                    { label: 'Subject', type: 'text', placeholder: 'What is this regarding?' },
                  ].map((field) => (
                    <div key={field.label}>
                      <label
                        className="font-body text-charcoal-light uppercase tracking-[0.15em]"
                        style={{ fontSize: '10px', display: 'block', marginBottom: '8px' }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        className="luxury-input"
                      />
                    </div>
                  ))}
                  <div>
                    <label
                      className="font-body text-charcoal-light uppercase tracking-[0.15em]"
                      style={{ fontSize: '10px', display: 'block', marginBottom: '8px' }}
                    >
                      Message
                    </label>
                    <textarea
                      required
                      placeholder="Tell us how we can help…"
                      rows={5}
                      className="luxury-textarea"
                    />
                  </div>
                  <div>
                    <button
                      type="submit"
                      className="inline-flex items-center font-body text-vanilla bg-burgundy hover:bg-burgundy-dark transition-colors duration-500 uppercase tracking-[0.2em]"
                      style={{ fontSize: '11px', padding: '14px 36px' }}
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </SectionReveal>
          </div>
        </div>
      </section>
    </>
  );
}

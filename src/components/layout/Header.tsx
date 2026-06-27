'use client';

/**
 * VANILLA WINDOW — HEADER
 *
 * Architecture: 3-column CSS Grid
 *   [Brand Lockup · justify-self:start]
 *   [Navigation  · justify-self:center]   ← sits at the true horizontal midpoint
 *   [CTA         · justify-self:end  ]
 *
 * Rules:
 *  • ONE Place Order button — desktop only inside the grid, replicated in mobile overlay.
 *  • Hamburger visible ONLY below 1024 px (lg breakpoint). Hidden on desktop.
 *  • logo3.png (pure logomark) + "Vanilla Window" wordmark = single brand lockup.
 *  • Optical alignment: wordmark shifted up ~4 px to align with logo's visual centre.
 *  • Container: max-width 1440 px, padding-inline 48 px (desktop) / 24 px (mobile).
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { luxuryEase } from '@/lib/animations';

/* ─── Data ─────────────────────────────────────────── */

const NAV = [
  { href: '/',             label: 'Home'        },
  { href: '/about',        label: 'About'       },
  { href: '/collections',  label: 'Collections' },
  { href: '/celebrations', label: 'Celebrations'},
  { href: '/journal',      label: 'Journal'     },
  { href: '/contact',      label: 'Contact'     },
];

const H = 88; // header height in px

/* ─── Shared style tokens ──────────────────────────── */

const BURGUNDY  = 'var(--color-burgundy)';
const VANILLA   = 'var(--color-vanilla)';
const CHARCOAL  = 'var(--color-charcoal-light)';
const HEADING   = 'var(--font-heading)';
const BODY      = 'var(--font-body)';

/* ─── Hamburger bar component ──────────────────────── */

function Bar({
  animate,
}: {
  animate: Parameters<typeof motion.span>[0]['animate'];
}) {
  return (
    <motion.span
      animate={animate}
      transition={{ duration: 0.36, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: 'block',
        width: 20,
        height: 1.5,
        background: BURGUNDY,
        borderRadius: 1,
        transformOrigin: 'center',
      }}
    />
  );
}

/* ─── Main component ────────────────────────────────── */

export default function Header() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const pathname = usePathname();

  /* scroll state */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  /* close on route change */
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  /* body scroll lock */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const bgScrolled = 'rgba(255,244,223,0.97)';
  const blurClass  = scrolled ? 'backdrop-blur-xl' : '';

  /* ── Render ─────────────────────────────────────── */
  return (
    <>
      {/* ══════════════════════════════════════════════
          DESKTOP + TABLET HEADER STRIP
          ══════════════════════════════════════════════ */}
      <motion.header
        initial={{ y: -H, opacity: 0 }}
        animate={{ y: 0,  opacity: 1 }}
        transition={{ duration: 0.9, ease: luxuryEase }}
        className={blurClass}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 50,
          height: H,
          backgroundColor: scrolled ? bgScrolled : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(207,192,170,0.45)' : 'none',
          transition: 'background-color 0.6s ease, border-color 0.6s ease',
        }}
      >
        {/*
         * Inner container — 3-column CSS grid.
         * Columns:  1fr   |   auto   |   1fr
         * Col 1 aligns to the start (logo flush with page content left edge).
         * Col 2 is sized to its content and snaps to the true horizontal centre.
         * Col 3 aligns to the end (CTA flush with page content right edge).
         */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            height: '100%',
            maxWidth: 1440,
            margin: '0 auto',
            paddingLeft: 48,
            paddingRight: 48,
          }}
        >

          {/* ── Col 1 · Brand Lockup ──────────────── */}
          <div style={{ justifySelf: 'start' }}>
            <BrandLockup />
          </div>

          {/* ── Col 2 · Navigation (desktop only) ─── */}
          <nav
            aria-label="Primary navigation"
            style={{
              justifySelf: 'center',
              display: 'flex',
              alignItems: 'center',
              gap: 44,
            }}
            className="hidden lg:flex"
          >
            {NAV.map((item) => (
              <NavLink key={item.href} item={item} pathname={pathname} />
            ))}
          </nav>

          {/* ── Col 3 · Right side ────────────────── */}
          <div
            style={{
              justifySelf: 'end',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            {/* Place Order — desktop */}
            <OrderButton className="hidden lg:inline-flex" />

            {/* Hamburger — mobile / tablet ONLY, never shown on desktop */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: 6,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 5,
                width: 36,
                height: 36,
              }}
            >
              <Bar animate={mobileOpen ? { rotate: 45,  y: 6.5 } : { rotate: 0, y: 0 }} />
              <Bar animate={mobileOpen ? { opacity: 0, scaleX: 0.2 } : { opacity: 1, scaleX: 1 }} />
              <Bar animate={mobileOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }} />
            </button>
          </div>

        </div>
      </motion.header>

      {/* ══════════════════════════════════════════════
          MOBILE / TABLET FULL-SCREEN OVERLAY
          ══════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{   opacity: 0 }}
            transition={{ duration: 0.35, ease: luxuryEase }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 49,
              background: VANILLA,
              display: 'flex',
              flexDirection: 'column',
              overflowY: 'auto',
            }}
          >
            {/* Mirror of the header strip (brand + close) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: H,
                paddingLeft: 24,
                paddingRight: 16,
                flexShrink: 0,
                borderBottom: '1px solid rgba(207,192,170,0.35)',
              }}
            >
              <BrandLockup small />

              {/* × close button */}
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 6,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 5,
                  width: 36,
                  height: 36,
                }}
              >
                <Bar animate={{ rotate: 45,  y: 6.5 }} />
                <Bar animate={{ opacity: 0 }} />
                <Bar animate={{ rotate: -45, y: -6.5 }} />
              </button>
            </div>

            {/* Navigation links */}
            <nav
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                paddingBottom: 96,
              }}
            >
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0  }}
                  exit={{   opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.04 + i * 0.06,
                    ease: luxuryEase,
                  }}
                  style={{ textAlign: 'center', width: '100%' }}
                >
                  <Link
                    href={item.href}
                    style={{
                      fontFamily: HEADING,
                      fontSize: 'clamp(26px, 5.5vw, 40px)',
                      letterSpacing: '0.03em',
                      color: pathname === item.href ? BURGUNDY : 'var(--color-charcoal)',
                      textDecoration: 'none',
                      display: 'block',
                      padding: '13px 0',
                      transition: 'color 0.3s',
                    }}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}

              {/* Single CTA */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0  }}
                exit={{   opacity: 0 }}
                transition={{ duration: 0.42, delay: 0.04 + NAV.length * 0.06, ease: luxuryEase }}
                style={{ marginTop: 36 }}
              >
                <OrderButton />
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hover styles injected once */}
      <style>{`
        .vw-nav-link { transition: color 0.38s ease; }
        .vw-nav-link:hover { color: ${BURGUNDY} !important; }
        .vw-order-btn:hover {
          background: transparent !important;
          color: ${BURGUNDY} !important;
          transform: translateY(-1px) !important;
        }
      `}</style>
    </>
  );
}

/* ─── Sub-components ─────────────────────────────── */

/**
 * BrandLockup
 * logo3.png (logomark only, transparent bg) + "Vanilla Window" serif wordmark.
 * Optical alignment: the wordmark is nudged up by 3px so its visual centre
 * aligns with the logo's ink centre, not its transparent bounding box.
 */
function BrandLockup({ small = false }: { small?: boolean }) {
  const logoSize    = small ? 36 : 42;
  const gap         = small ? 10 : 13;
  const fontSize    = small ? 17 : 20;

  return (
    <Link
      href="/"
      aria-label="Vanilla Window — home"
      style={{
        display: 'inline-flex',
        alignItems: 'center',       /* baseline alignment frame */
        gap,
        textDecoration: 'none',
        lineHeight: 1,
      }}
    >
      {/* Logomark */}
      <Image
        src="/images/logo3.png"
        alt=""
        aria-hidden="true"
        width={logoSize}
        height={logoSize}
        priority
        style={{
          width:  logoSize,
          height: logoSize,
          objectFit: 'contain',
          flexShrink: 0,
          display: 'block',
          transform: small ? 'translateY(1.5px)' : 'translateY(2px)',
        }}
      />

      {/* Wordmark — Cormorant Garamond, optically nudged up */}
      <span
        style={{
          fontFamily: HEADING,
          fontSize,
          fontWeight: 600,
          letterSpacing: '0.05em',
          color: BURGUNDY,
          whiteSpace: 'nowrap',
          userSelect: 'none',
          lineHeight: 1,
          /*
           * Optical correction: Cormorant has a tall descender zone that pushes
           * the visual text block slightly lower than mathematical centre.
           * A 3–4 px upward nudge brings cap-height into optical alignment
           * with the logo's arch top. Test at 100 %, 125 %, 150 % zoom.
           */
          transform: 'translateY(-1px)',
        }}
      >
        Vanilla Window
      </span>
    </Link>
  );
}

/**
 * NavLink — single desktop navigation item with animated active indicator.
 */
function NavLink({
  item,
  pathname,
}: {
  item: { href: string; label: string };
  pathname: string;
}) {
  const active = pathname === item.href;

  return (
    <Link
      href={item.href}
      className="vw-nav-link"
      style={{
        position: 'relative',
        fontFamily: BODY,
        fontSize: 11,
        fontWeight: active ? 500 : 400,
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: active ? BURGUNDY : CHARCOAL,
        textDecoration: 'none',
        paddingBottom: 3,
      }}
    >
      {item.label}

      {active && (
        <motion.span
          layoutId="nav-underline"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 1,
            background: BURGUNDY,
            borderRadius: 1,
          }}
          transition={{ duration: 0.42, ease: luxuryEase }}
        />
      )}
    </Link>
  );
}

/**
 * OrderButton — single pill CTA used in both desktop header and mobile overlay.
 */
function OrderButton({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/order"
      className={`vw-order-btn ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: BODY,
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: VANILLA,
        background: BURGUNDY,
        border: `1.5px solid ${BURGUNDY}`,
        borderRadius: 100,
        height: 44,
        padding: '0 28px',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        transition: 'background 0.4s ease, color 0.4s ease, transform 0.3s ease',
        boxShadow: '0 2px 14px rgba(141,45,50,0.15)',
      }}
    >
      Place Order
    </Link>
  );
}

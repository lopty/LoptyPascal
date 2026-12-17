import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useRevealMotion } from './useRevealMotion';
import { BookingPrompt, CalendarIcon } from './BookingPrompt';
import { PrezloCallout } from './PrezloCallout';
import { BIO_FOOTER, CONTACT, NAME, NAV, PROFILES } from '../site';

// Renders [label](/path) and [label](https://...) inside copy as real links.
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (!m) return <React.Fragment key={i}>{part}</React.Fragment>;
        const [, label, href] = m;
        return href.startsWith('/') ? (
          <Link key={i} to={href} className="text-link">{label}</Link>
        ) : (
          <a key={i} href={href} className="text-link" rel="noopener">{label}</a>
        );
      })}
    </>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M2 11 11 3v10l-9 8V11Zm11-8 9-1v11l-9 8V3Z" /></svg><span>Lopty Pascal</span>
        </Link>
        <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close ×' : 'Menu ☰'}</button>
        <nav id="main-nav" aria-label="Main" className={`main-nav ${menuOpen ? 'is-open' : ''}`}>
          {NAV.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `transition-colors hover:text-luxury-accent ${isActive ? 'font-semibold text-black' : 'text-black/70'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="nav-booking-actions"><a href={CONTACT.whatsapp} className="btn-primary" onClick={() => setMenuOpen(false)}><img src="/platforms/whatsapp.svg" width="18" height="18" alt="WhatsApp brand logo" aria-hidden="true" />WhatsApp</a><a href={CONTACT.calendly} className="btn-secondary" rel="noopener" onClick={() => setMenuOpen(false)}><CalendarIcon />Book meeting</a></div>
        </nav>
        <div className="header-actions"><a href={CONTACT.whatsapp} className="header-cta"><img src="/platforms/whatsapp.svg" width="18" height="18" alt="WhatsApp brand logo" aria-hidden="true" />WhatsApp</a><a href={CONTACT.calendly} className="header-meeting" rel="noopener"><CalendarIcon />Book meeting</a></div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer mt-24 border-t border-black/10 bg-neutral-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-serif text-lg font-bold text-black">{NAME}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-black/70">{BIO_FOOTER}</p>
          <p className="mt-3 text-sm text-black/70">Dubai, United Arab Emirates</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-black/50">Site</p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV.map(item => (
              <li key={item.to}><Link to={item.to} className="text-black/80 hover:text-luxury-accent">{item.label}</Link></li>
            ))}
            <li><Link to="/services/seo-expert-dubai" className="text-black/80 hover:text-luxury-accent">SEO expert in Dubai</Link></li>
            <li><Link to="/services/ai-seo-expert-dubai" className="text-black/80 hover:text-luxury-accent">AI SEO expert in Dubai</Link></li>
            <li><Link to="/services/geo-consultant-dubai" className="text-black/80 hover:text-luxury-accent">GEO consultant in Dubai</Link></li>
            <li><Link to="/services/ai-visibility-consultant-dubai" className="text-black/80 hover:text-luxury-accent">AI visibility consultant in Dubai</Link></li>
            <li><Link to="/services/generative-engine-optimization-uae" className="text-black/80 hover:text-luxury-accent">Generative engine optimization</Link></li>
            <li><Link to="/services/ai-seo-geo-consulting-dubai" className="text-black/80 hover:text-luxury-accent">AI SEO and GEO consulting</Link></li>
            <li><Link to="/services/digital-marketing-audit-and-strategy-dubai" className="text-black/80 hover:text-luxury-accent">Digital marketing audit and strategy</Link></li>
            <li><Link to="/services/ai-seo-freelancer-dubai" className="text-black/80 hover:text-luxury-accent">AI SEO freelancer in Dubai</Link></li>
            <li><Link to="/services/llm-visibility-dubai" className="text-black/80 hover:text-luxury-accent">LLM visibility</Link></li>
            <li><Link to="/services/technical-seo-dubai" className="text-black/80 hover:text-luxury-accent">Technical SEO in Dubai</Link></li>
            <li><Link to="/services/aeo-expert-dubai" className="text-black/80 hover:text-luxury-accent">AEO expert in Dubai</Link></li>
            <li><Link to="/services/seo-services-dubai" className="text-black/80 hover:text-luxury-accent">SEO services in Dubai</Link></li>
            <li><Link to="/services/lead-generation-dubai" className="text-black/80 hover:text-luxury-accent">Lead generation in Dubai</Link></li>
            <li><Link to="/services/google-ads-management-dubai" className="text-black/80 hover:text-luxury-accent">Google Ads management</Link></li>
            <li><Link to="/methodology" className="text-black/80 hover:text-luxury-accent">Methodology</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-black/50">Profiles</p>
          <ul className="mt-3 space-y-2 text-sm">
            {PROFILES.map(p => (
              <li key={p.url}><a href={p.url} rel="me noopener" className="text-black/80 hover:text-luxury-accent">{p.label}</a></li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <a href={CONTACT.whatsapp} rel="noopener" className="text-black/80 hover:text-luxury-accent">WhatsApp: {CONTACT.whatsappLabel}</a>
          </p>
        </div>
      </div>
      <div className="border-t border-black/10 px-4 py-5 text-center text-xs text-black/50">
        © 2026 {NAME}. Dubai, UAE.
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  useRevealMotion(pathname);
  return (
    <div className="site-layout flex min-h-screen flex-col bg-white text-black">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-white focus:p-2">Skip to content</a>
      <Header />
      {/* Positioning line on every page: plain text with a short rule, not a pill. */}
      <p className="site-tagline section-shell">#1 AI SEO and GEO Expert in Dubai, UAE</p>
      <main id="main" className="flex-1">{children}</main>
      <PrezloCallout />
      <Footer />
      <BookingPrompt />
    </div>
  );
}

// The single next step offered on every page. No pressure language.
export function NextStep({ heading = 'Talk to Lopty' }: { heading?: string }) {
  return (
    <section aria-labelledby="next-step" className="next-step mt-16 rounded-lg border border-black/10 bg-neutral-50 p-6 sm:p-8">
      <h2 id="next-step" className="font-serif text-2xl font-bold">{heading}</h2>
      <p className="mt-3 max-w-2xl text-black/70">
        Send a message with your website and what you want to achieve. You will get a straight answer on whether this is something I can help with.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={CONTACT.whatsapp} rel="noopener" className="btn-primary">Message on WhatsApp</a>
        <Link to="/contact" className="btn-secondary">All contact options</Link>
      </div>
    </section>
  );
}

export function Breadcrumbs({ trail }: { trail: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-black/50">
      <ol className="flex flex-wrap items-center gap-2">
        {trail.map((t, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {t.to ? <Link to={t.to} className="hover:text-luxury-accent">{t.label}</Link> : <span className="text-black/70">{t.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

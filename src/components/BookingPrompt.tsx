import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { CONTACT } from '../site';

declare global {
  interface Window { Calendly?: { initPopupWidget: (options: { url: string }) => void } }
}

let calendarLoader: Promise<void> | undefined;
function loadCalendar() {
  if (window.Calendly) return Promise.resolve();
  if (calendarLoader) return calendarLoader;
  calendarLoader = new Promise<void>((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://assets.calendly.com/assets/external/widget.css';
    document.head.appendChild(css);
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    script.onload = () => window.Calendly ? resolve() : reject(new Error('Calendar unavailable'));
    script.onerror = () => reject(new Error('Calendar unavailable'));
    document.body.appendChild(script);
  });
  return calendarLoader;
}

export function CalendarIcon() {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M7 2v6m10-6v6M3 11h18m-13 5h3" /></svg>;
}

export function BookingPrompt() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const interacted = useRef(false);
  const markSeen = useCallback(() => {
    interacted.current = true;
    try { sessionStorage.setItem('lopty-booking-prompt', 'seen'); } catch { /* Optional preference storage. */ }
  }, []);
  const close = useCallback(() => {
    const restoreFocus = wrapper.current?.contains(document.activeElement);
    markSeen();
    setOpen(false);
    if (restoreFocus) launcher.current?.focus();
  }, [markSeen]);

  useEffect(() => {
    try { if (sessionStorage.getItem('lopty-booking-prompt') === 'seen') return; } catch { /* Still usable without storage. */ }
    const timer = window.setTimeout(() => {
      if (interacted.current) return;
      setOpen(true);
      markSeen();
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [markSeen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close(); };
    const onOutside = (event: PointerEvent) => { if (!wrapper.current?.contains(event.target as Node)) close(); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [open, close]);

  const bookMeeting = async (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    markSeen();
    try {
      await loadCalendar();
      window.Calendly!.initPopupWidget({ url: CONTACT.calendly });
      setOpen(false);
    } catch { window.location.assign(CONTACT.calendly); }
    finally { setLoading(false); }
  };

  return <div className="booking-prompt" ref={wrapper}>
    {open && <aside id="booking-prompt-panel" className="booking-prompt-panel" role="dialog" aria-modal="false" aria-label="Talk to Lopty">
      <div className="booking-prompt-head"><img src="/lopty-pascal-320.webp" width="52" height="52" alt="Portrait of Lopty Pascal" /><div><strong>Lopty Pascal</strong><span>AI SEO · GEO · Digital marketing</span></div><button type="button" aria-label="Close booking prompt" onClick={close}>×</button></div>
      <div className="booking-prompt-body"><p>Want to discuss your website and the customers you want to reach?</p><a href={CONTACT.whatsapp} className="booking-whatsapp" target="_blank" rel="noopener noreferrer"><img src="/platforms/whatsapp.svg" width="20" height="20" alt="WhatsApp brand logo" aria-hidden="true" />Book on WhatsApp<span aria-hidden="true">↗</span></a><a href={CONTACT.calendly} className="booking-calendar" onClick={bookMeeting} aria-busy={loading}><CalendarIcon />{loading ? 'Opening calendar…' : 'Book meeting'}<span aria-hidden="true">↗</span></a></div>
    </aside>}
    <button ref={launcher} type="button" className="booking-prompt-launcher" aria-label={open ? 'Close booking prompt' : 'Talk to Lopty on WhatsApp or book a meeting'} aria-controls={open ? 'booking-prompt-panel' : undefined} aria-expanded={open} onClick={() => { markSeen(); setOpen(value => !value); }}>
      <img className="booking-launcher-portrait" src="/lopty-pascal-320.webp" width="44" height="44" alt="Portrait of Lopty Pascal" /><span>Book on WhatsApp</span><img className="booking-launcher-icon" src="/platforms/whatsapp.svg" width="22" height="22" alt="WhatsApp brand logo" aria-hidden="true" />
    </button>
  </div>;
}

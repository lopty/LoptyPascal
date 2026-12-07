import { PREZLO_URL } from '../site';

// The Prezlo invitation on every page. It says plainly that it is Lopty's own platform.
export function PrezloCallout() {
  return <aside className="prezlo-callout section-shell" aria-label="Prezlo platform">
    <div>
      <strong>Have a team and want a tool for this?</strong>
      <span>Try Prezlo, the AI SEO and GEO platform I co-founded: audits, a weekly plan, drafting and AI visibility tracking.</span>
    </div>
    <a className="btn-primary" href={PREZLO_URL} target="_blank" rel="noopener noreferrer">Try Prezlo ↗</a>
  </aside>;
}

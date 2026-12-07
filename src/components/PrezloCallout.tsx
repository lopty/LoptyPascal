import { PREZLO_URL } from '../site';

// The Prezlo invitation on every page. It says plainly that it is Lopty's own platform.
export function PrezloCallout() {
  return <aside className="prezlo-callout section-shell" aria-label="Prezlo platform">
    <div>
      <strong>Need an AI SEO tool for your team?</strong>
      <span>Prezlo is the AI SEO platform I co-founded for UAE businesses and in-house teams: audits, a weekly plan, drafting and AI visibility tracking.</span>
    </div>
    <a className="btn-primary" href={PREZLO_URL} target="_blank" rel="noopener noreferrer">Try Prezlo ↗</a>
  </aside>;
}

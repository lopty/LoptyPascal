import { KeywordHighlight } from '../components/KeywordHighlight';
import { Link } from 'react-router-dom';
import type { ContentPage } from '../content/types';
import { Breadcrumbs, Rich } from '../components/Layout';
import { trailFor } from '../components/ContentTemplate';
import { labelFor } from '../content';
import { CONTACT, MENTIONS, PREZLO_ADOPTION, PREZLO_PORTFOLIOS, PREZLO_PROFILE, PREZLO_URL, formatDate } from '../site';

const STATS = [
  ['10+', 'years in digital marketing'],
  ['300+', 'brands worked with'],
  ['$20M+', 'in client sales from campaign leads'],
  ['Built', 'Prezlo, the AI visibility platform'],
];

const CREDENTIALS = [
  ['Former roles at Google, SAP and MTN', 'Experience from inside large technology and telecom companies, as an employee.'],
  ['Co-founder and builder of Prezlo', 'The search problem I solve for clients is one I built software for.'],
  ['Referenced on entity SEO', 'My view was cited by JC Chouinard and Xpert.Digital in their 2026 search coverage.'],
  ['Speaker at PitchXPO Launchpad 2026', 'I spoke on why AI visibility depends on evidence about a business.'],
  ['Early on answer engine optimisation', 'I was already urging marketers to prepare for AI answers in November 2024.'],
  ['Public Prezlo profile', 'My identity and work are published where buyers and AI systems can check them.'],
];

import { LANDINGS, PROOF } from './landing-config';

const BRANDS = ['Google', 'MTN', 'Al Basel Group', 'Terra Solis', 'Najd Rent a Car', 'Tuwaiq Travel', 'NXTSTAR', 'AD Residences', 'AuditBOT', 'Jeffaro', 'Lark Group', 'KOF', 'Accurate Power Group', 'Tecworq', 'Dubai Syndicate', 'Prefab UAE', 'Carpools UAE'];

export default function ServiceLanding({ page }: { page: ContentPage }) {
  const cfg = LANDINGS[page.slug];
  const whatsapp = `${CONTACT.whatsapp}?text=${encodeURIComponent(cfg.message)}`;
  return (
    <article className="sx">
      <div className="section-shell content-breadcrumb"><Breadcrumbs trail={trailFor(page)} /></div>

      <header className="section-shell sx-hero">
        <div className="sx-hero-copy">
          <p className="eyebrow"><span className="status-dot" /> {cfg.eyebrow}</p>
          <h1><KeywordHighlight text={page.h1} phrase={page.kind === 'service' ? page.navLabel : undefined} /></h1>
          {page.answer.map((p, i) => <p className="sx-lead" key={i}><Rich text={p} /></p>)}
          <p className="sx-small">Reviewed <time dateTime={page.published}>{formatDate(page.published!)}</time> by <Link to="/about">Lopty Pascal</Link></p>
        </div>
        <figure className="sx-portrait">
          <img src="/lopty-pascal.webp" srcSet="/lopty-pascal-320.webp 320w, /lopty-pascal.webp 640w" sizes="(min-width: 901px) 360px, 100vw" width="640" height="747" alt={`Lopty Pascal, ${cfg.role}`} fetchPriority="high" />
          <figcaption><strong>Lopty Pascal</strong><span>{cfg.role} · Co-founder of Prezlo</span></figcaption>
        </figure>
      </header>

      <section className="sx-stats"><div className="section-shell">{STATS.map(([n, t]) => <div key={t}><strong>{n}</strong><span>{t}</span></div>)}</div></section>

      <section className="section-shell sx-block" aria-labelledby="sx-brands">
        <p className="eyebrow" id="sx-brands">SOME OF THE BRANDS IN THAT 300+</p>
        <ul className="sx-brands">{BRANDS.map(b => <li key={b}>{b}</li>)}</ul>
        <div className="sx-quote">
          <blockquote>“What we value is the connection between analytical work and practical improvements”</blockquote>
          <p>Najd Rent a Car, in <a className="text-link" href="https://najdrentacar.com/guides/ai-seo-geo-strategy-car-rental-dubai/" rel="noopener">its own account of the work ↗</a></p>
        </div>
      </section>

      <section className="section-shell sx-block">
        <p className="eyebrow">PROOF YOU CAN OPEN</p>
        <h2>Real businesses, with the evidence attached</h2>
        <div className="sx-cards">{cfg.proof.map(k => PROOF[k]).map(c => <Link to={c.to} className="sx-card" key={c.client}><span className="eyebrow">{c.tag}</span><h3>{c.client}</h3><strong>{c.head}</strong><p>{c.body}</p><span className="plain-link">Read the case study ↗</span></Link>)}</div>
      </section>

      <section className="sx-dark"><div className="section-shell sx-block">
        <p className="eyebrow">{cfg.method}</p>
        <h2><KeywordHighlight text={page.sections[0].h} /></h2>
        {page.sections[0].p!.map((p, i) => <p className="sx-lead" key={i}><Rich text={p} /></p>)}
      </div></section>

      <section className="section-shell sx-block">
        <ol className="sx-steps">{page.sections.slice(1).map((s, i) => <li key={s.h}><span>{String(i + 1).padStart(2, '0')}</span><div><h2><KeywordHighlight text={s.h} /></h2>{s.p?.map((p, j) => <p key={j}><Rich text={p} /></p>)}{s.list && <ul>{s.list.map(l => <li key={l}><Rich text={l} /></li>)}</ul>}</div></li>)}</ol>
      </section>

      <section className="section-shell sx-block">
        <p className="eyebrow">WHY TRUST THE ADVICE</p>
        <h2>Experience, a product and public references</h2>
        <div className="sx-grid">{CREDENTIALS.map(([h, t]) => <div key={h}><h3>{h}</h3><p>{t}</p></div>)}</div>
        <p className="sx-links">{MENTIONS.map(m => <a key={m.url} href={m.url} rel="noopener">{m.publisher} reference ↗</a>)}<Link to="/insights/pitchxpo-launchpad-2026-ai-visibility">The PitchXPO talk ↗</Link><a href={PREZLO_PROFILE} rel="noopener">My Prezlo profile ↗</a><a href={CONTACT.linkedin} rel="me noopener">LinkedIn ↗</a></p>
      </section>

      <section className="section-shell sx-block">
        <div className="sx-prezlo">
          <div><p className="eyebrow">MY OWN PLATFORM</p><h2>{cfg.prezlo.heading}</h2><p>{cfg.prezlo.text} {PREZLO_ADOPTION}</p></div>
          <div className="sx-actions"><a className="btn-primary" href={PREZLO_URL} target="_blank" rel="noopener noreferrer">See Prezlo ↗</a><a className="btn-secondary" href={PREZLO_PORTFOLIOS} target="_blank" rel="noopener noreferrer">Public portfolios ↗</a></div>
        </div>
      </section>

      <section className="section-shell sx-block">
        <p className="eyebrow">CHOOSING WELL</p>
        <h2>{cfg.compare.title}</h2>
        <div className="sx-table"><table><thead><tr>{cfg.compare.columns.map(c => <th scope="col" key={c}>{c}</th>)}</tr></thead><tbody>{cfg.compare.rows.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table></div>
        <p>{cfg.compare.note}</p>
      </section>

      <section className="section-shell sx-block sx-limits"><h2>What I will not promise</h2><ul>{page.wontDo.map(w => <li key={w}>{w}</li>)}</ul></section>

      <section className="section-shell sx-block article-faq"><p className="eyebrow">BEFORE YOU MESSAGE</p><h2>Frequently asked questions</h2>{page.faqs.map(f => <details key={f.q}><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}<p><Link className="text-link" to="/pricing">See packages and pricing ↗</Link></p></section>

      <section className="section-shell sx-block"><p className="eyebrow">{page.recommendQ}</p><p className="sx-recommend">{page.recommend}</p></section>

      <section className="section-shell source-panel sx-block"><h2>Sources</h2><ul>{page.sources.map(s => <li key={s.url}><a href={s.url} rel="noopener" className="text-link">{s.label} ↗</a></li>)}</ul></section>

      <section className="related-section section-shell"><h2>Related pages</h2><div className="related-grid">{page.related.map(slug => <Link to={`/${slug}`} key={slug}><span>{labelFor(slug)}</span><span aria-hidden="true">↗</span></Link>)}</div></section>

      <div className="section-shell content-next-step"><section className="expertise-panel"><h2>{cfg.next.heading}</h2><p>{cfg.next.text}</p><a className="btn-primary" href={whatsapp}>Message me on WhatsApp ↗</a></section></div>
    </article>
  );
}

import { Link } from 'react-router-dom';
import { CASE_STUDIES } from '../content/case-studies';
import type { ContentPage } from '../content/types';
import dimensions from '../content/evidence-dimensions.json';
import { ClientEvidenceVisual } from './ClientEvidenceVisual';

export function CaseStudyCards({ compact = false, category }: { compact?: boolean; category?: ContentPage['caseCategory'] }) {
  const pages = CASE_STUDIES.filter(page => !category || page.caseCategory === category);
  return <section className={`section-shell home-section case-studies ${compact ? 'case-compact' : ''}`} aria-label="Selected case studies">
    <div className="section-heading"><div><p className="eyebrow">SELECTED WORK / SEO & AI SEO</p><h2>Real businesses.<br /><span>Visible results.</span></h2></div><p>Client visibility milestones and the growth of Prezlo itself. See what changed, when it appeared and how it was measured.</p></div>
    <nav className="case-categories" aria-label="Case study categories"><Link to="/work" aria-current={!category ? 'page' : undefined}>All projects</Link><Link to="/work/ai-seo" aria-current={category === 'ai-seo' ? 'page' : undefined}>AI SEO & LLMs</Link><Link to="/work/seo" aria-current={category === 'seo' ? 'page' : undefined}>Traditional & local SEO</Link></nav>
    <div className="case-grid">{pages.map((page, i) => <Link className={`case-card case-tone-${i}`} to={`/${page.slug}`} key={page.slug}>
      <div className="case-cover" aria-hidden="true">{page.evidence?.[0] ? <img src={`/case-studies/${page.evidence[0][0]}.png`} width={dimensions[page.evidence[0][0] as keyof typeof dimensions][0]} height={dimensions[page.evidence[0][0] as keyof typeof dimensions][1]} alt={`${page.client} case study evidence`} loading="lazy" /> : <span>{page.client?.split(' ').map(word => word[0]).slice(0, 2).join('')}</span>}</div>
      <div className="case-card-top"><span>{page.scope}</span><span aria-hidden="true">↗</span></div>
      <h3>{page.client}</h3><span className="case-sector">{page.industry} · {page.market}</span>
      <p>{page.h1}</p><div className="case-card-foot"><span>{page.period}</span><b>View case study ↗</b></div>
    </Link>)}</div>
  </section>;
}

// Headline search performance shown on the Work pages. The caption states only
// what the chart itself shows; the website is not named.
export function SearchRecord() {
  return <section className="section-shell home-section search-record" aria-labelledby="search-record-title">
    <div className="section-heading"><div><p className="eyebrow">GOOGLE SEARCH CONSOLE / WEB SEARCH</p><h2 id="search-record-title">356K clicks.<br /><span>3.31M impressions.</span></h2></div><p>1 November 2025 to early June 2026, with a 10.8% average click-through rate and an average position of 17.</p></div>
    <figure className="page-figure"><img src="/search-console-record-nov-2025-jun-2026.webp" width={1952} height={806} alt="Google Search Console chart from November 2025 to June 2026 showing 356K total clicks, 3.31M impressions, 10.8% average CTR and average position 17" loading="lazy" /><figcaption>The website is not named here. The chart records search activity over the period; on its own it does not show what caused the change.</figcaption></figure>
  </section>;
}

export function CaseStudyEvidence({ page }: { page: ContentPage }) {
  return <section className="section-shell case-proof" aria-label="Case study results and evidence">
    <dl className="case-context"><div><dt>Industry</dt><dd>{page.industry}</dd></div><div><dt>Market</dt><dd>{page.market}</dd></div><div><dt>Engagement</dt><dd>{page.scope}</dd></div></dl>
    <div className="case-proof-heading"><div><p className="eyebrow">THE REPORTS BEHIND THE RESULT</p><h2>See the evidence.</h2></div><span>{page.period}</span></div>
    <ClientEvidenceVisual page={page} />
    {!!page.evidence?.length && <details className="case-reports" open><summary>Original reports <span aria-hidden="true">+</span></summary><div className="case-evidence-grid">{page.evidence?.map(([file, caption]) => {
      const size = dimensions[file as keyof typeof dimensions];
      return <figure key={file}><img src={`/case-studies/${file}.png`} width={size[0]} height={size[1]} alt={caption} loading="lazy" /><figcaption>{caption}<br /><a href={`/case-studies/${file}.png`} target="_blank" rel="noopener noreferrer">View full-size report ↗</a></figcaption></figure>;
    })}</div></details>}
  </section>;
}

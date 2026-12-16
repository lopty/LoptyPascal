import { KeywordHighlight } from './KeywordHighlight';
import { CaseStudyCards, CaseStudyEvidence, SearchRecord } from './CaseStudies';
import { Link } from 'react-router-dom';
import { Fragment, useEffect, useRef } from 'react';
import type { ContentPage } from '../content/types';
import { HUBS, hubOf, labelFor } from '../content';
import { CONTACT, MENTIONS, NAME, PREZLO_URL, REVIEWED, REVIEWED_LABEL, formatDate } from '../site';
import { Breadcrumbs, Rich } from './Layout';

export function trailFor(page: ContentPage) {
  const trail: { label: string; to?: string }[] = [{ label: 'Home', to: '/' }];
  if (page.kind === 'case-study') trail.push({ label: 'Work', to: '/work' });
  if (page.kind === 'case-study' && page.caseCategory) trail.push({ label: page.caseCategory === 'ai-seo' ? 'AI SEO & LLMs' : 'Traditional & local SEO', to: `/work/${page.caseCategory}` });
  if (page.slug === 'work/ai-seo' || page.slug === 'work/seo') trail.push({ label: 'Work', to: '/work' });
  if (page.kind === 'service') trail.push({ label: 'Services', to: '/services' });
  if (page.kind === 'insight') trail.push({ label: 'Insights', to: '/insights' });
  if (page.kind === 'industry') trail.push({ label: HUBS[hubOf(page)].crumb, to: `/${hubOf(page)}` });
  trail.push({ label: page.navLabel });
  return trail;
}

const SERVICE_FEATURES: Record<string, { label: string; title: string; steps: string[] }> = {
  'services/ai-lead-generation-dubai': { label: 'FROM AI SEARCH TO ENQUIRY', title: 'Give the right buyer a way to act.', steps: ['Define which enquiries are worth pursuing', 'Build a page that answers the buyer’s question', 'Match contact actions to actual enquiries'] },
  'services/ai-seo-for-service-providers': { label: 'MAKE YOUR SERVICE EASY TO EVALUATE', title: 'Show buyers where you fit.', steps: ['State which work you take on', 'Connect each service to verifiable proof', 'Check how AI assistants describe you'] },
  'services/ai-seo-geo': { label: 'SEARCH IS CHANGING', title: 'Make your expertise easier to discover.', steps: ['Document your trust signals', 'Position your strongest outcomes', 'Create connected knowledge graphs'] },
  'services/digital-marketing-specialist': { label: 'FROM SEARCH TO SALE', title: 'Connect your campaigns to your customers.', steps: ['Reach people with buying intent', 'Build a clear path to conversion', 'Measure leads and learn from sales'] },
  'services/digital-marketing-consultant': { label: 'CLARITY BEFORE ACTIVITY', title: 'Know what to do next. And why.', steps: ['Understand what is working', 'Prioritize the opportunities', 'Give your team a practical plan'] },
};

// Closing author profile on every article. Each line stays under about 140
// characters on purpose: the audit treats a longer paragraph repeated across
// pages as duplicate content.
function AuthorProfile() {
  return (
    <aside className="author-profile" aria-labelledby="author-profile-title">
      <img src="/lopty-pascal-320.webp" width={96} height={96} alt="Portrait of Lopty Pascal, AI SEO and GEO consultant in Dubai" loading="lazy" />
      <div>
        <p className="eyebrow">ABOUT THE AUTHOR</p>
        <h2 id="author-profile-title">{NAME}, AI SEO and GEO consultant in Dubai</h2>
        <p>{NAME} is an AI SEO and GEO consultant in Dubai, and the co-founder and builder of Prezlo.</p>
        <p>I help brands and professionals get found, verified and recommended by AI assistants such as ChatGPT, Perplexity and Gemini.</p>
        <p className="author-profile-links">
          <Link to="/about" rel="author">About {NAME}</Link>
          <Link to="/services/ai-seo-geo">AI SEO and GEO consulting</Link>
          <Link to="/prezlo">Prezlo</Link>
          <a href={CONTACT.linkedin} rel="me noopener">LinkedIn</a>
        </p>
      </div>
    </aside>
  );
}

export default function ContentTemplate({ page }: { page: ContentPage }) {
  const contentsRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 760px)');
    const updateContents = () => { if (contentsRef.current) contentsRef.current.open = !mobile.matches; };
    updateContents();
    mobile.addEventListener('change', updateContents);
    return () => mobile.removeEventListener('change', updateContents);
  }, [page.slug]);
  const landing = page.kind === 'service' || page.kind === 'industry';
  const projectMessage = encodeURIComponent(page.kind === "case-study" ? `Hi Lopty, I read your case study on ${page.client ?? page.navLabel} and would like to discuss a similar project. My website is:` : `Hi Lopty, I am interested in ${page.navLabel}. My website and the outcome I want are:`);
  const projectLink = `${CONTACT.whatsapp}?text=${projectMessage}`;
  const figures = (after: number) => (page.media ?? []).filter(m => m.after === after).map(m => <figure className="page-figure" key={m.src}><img src={m.src} width={m.width} height={m.height} alt={m.alt} loading="lazy" /><figcaption>{m.caption}</figcaption></figure>);
  const feature = SERVICE_FEATURES[page.slug] ?? {
    label: 'BUILT AROUND YOUR SECTOR', title: 'The right approach starts with your business.',
    steps: ['Understand how your customers search', 'Focus on the channels that fit', 'Measure what matters to your business'],
  };
  const wordCount = JSON.stringify([page.answer, page.sections, page.wontDo, page.faqs, page.recommend]).split(/\s+/).length;
  const contents = [
    ...page.sections.map((section, i) => ({ id: `section-${i + 1}`, label: section.h })),
    ...(page.wontDo.length ? [{ id: 'expectations', label: 'Expectations & limits' }] : []),
    { id: 'questions', label: 'Your questions, answered' },
    ...(page.sources.length ? [{ id: 'sources', label: 'Sources & references' }] : []),
  ];
  return (
    <article className={`content-page ${landing ? 'landing-page' : 'reading-page'}`}>
      <div className="section-shell content-breadcrumb"><Breadcrumbs trail={trailFor(page)} /></div>
      <header className="content-hero section-shell">
        <div className="content-hero-copy">
          <p className="eyebrow">{page.kind === 'case-study' ? `${page.client} / ${page.scope}` : landing ? (page.kind === 'industry' ? 'INDUSTRY EXPERTISE · DUBAI & BEYOND' : 'WORK WITH LOPTY · SERVICES') : (page.topic ? `${page.topic} / FIELD NOTES` : 'EXPERIENCE & PERSPECTIVE')}</p>
          <h1><KeywordHighlight text={page.h1} phrase={page.kind === 'service' ? page.navLabel : undefined} /></h1>
          <div className="content-byline">
            <img src="/lopty-pascal-320.webp" width="40" height="40" alt="Lopty Pascal, author and digital marketing consultant" />
            <div><Link to="/about">{NAME}</Link><span>{page.published ? <>Published <time dateTime={page.published}>{formatDate(page.published)}</time>{page.updated && <> · Updated <time dateTime={page.updated}>{formatDate(page.updated)}</time></>}</> : <>Reviewed <time dateTime={page.updated ?? REVIEWED}>{page.updated ? formatDate(page.updated) : REVIEWED_LABEL}</time></>} · {Math.max(1, Math.ceil(wordCount / 220))} min read</span></div>
          </div>
          {page.slug === 'prezlo' && <div className="landing-actions"><a href={PREZLO_URL} className="btn-primary" target="_blank" rel="noopener noreferrer">Try Prezlo ↗</a></div>}
          {landing && <div className="landing-actions"><Link to="/pricing" className="plain-link">View pricing ↗</Link><a href="#overview" className="plain-link">Explore the approach ↓</a></div>}
        </div>
        {landing && <div className="service-feature"><p className="eyebrow">{feature.label}</p><h2>{feature.title}</h2><ol>{feature.steps.map((step, i) => <li key={step}><span>0{i + 1}</span>{step}</li>)}</ol><Link to="/prezlo" className="feature-signoff">From the co-founder & builder of Prezlo <span aria-hidden="true">↗</span></Link></div>}
      </header>
      <div className="page-evidence section-shell"><span className="eyebrow">BUILDER OF PREZLO · ENTITY SEO PERSPECTIVE REFERENCED IN</span>{MENTIONS.map(m => <a href={m.url} key={m.url} rel="noopener">{m.publisher} ↗</a>)}<a href={PREZLO_URL} target="_blank" rel="noopener noreferrer">Try Prezlo ↗</a></div>
      {(page.slug === 'work' || page.slug === 'work/seo') && <SearchRecord />}
      {page.slug === 'work' && <CaseStudyCards />}
      {page.slug === 'work/ai-seo' && <CaseStudyCards category="ai-seo" />}
      {page.slug === 'work/seo' && <CaseStudyCards category="seo" />}
      
      {page.kind === 'case-study' && <CaseStudyEvidence page={page} />}
      <div className="content-layout section-shell">
        <aside className="reader-sidebar">
          <details className="contents-menu" ref={contentsRef} open>
            <summary>On this page <span aria-hidden="true">⌄</span></summary>
            <nav aria-label="On this page"><a href="#overview">The overview</a>{contents.map(item => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}</nav>
          </details>
          <div className="sidebar-note"><span className="eyebrow">LET’S CONNECT THE DOTS</span><p>Have a question about your own business?</p><a href={projectLink} className="plain-link">Message me on WhatsApp ↗</a></div>
        </aside>
        <div className="reading-column">
          <section id="overview" className="content-overview" aria-label="The overview"><p className="eyebrow">{landing ? 'THE APPROACH' : 'AT A GLANCE'}</p>{page.answer.map((p, i) => <p key={i}><Rich text={p} /></p>)}</section>
          {figures(-1)}
          <div className="prose-body reading-body">
            {page.sections.map((s, i) => <Fragment key={s.h}><section id={`section-${i + 1}`} className="article-section"><div className="article-section-heading"><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h2><KeywordHighlight text={s.h} /></h2></div>{s.p?.map((p, j) => <p key={j}><Rich text={p} /></p>)}{s.list && <ul>{s.list.map((li, j) => <li key={j}><Rich text={li} /></li>)}</ul>}{s.table && <div className="article-table-wrap"><table className="article-table"><thead><tr>{s.table.columns.map(col => <th key={col} scope="col">{col}</th>)}</tr></thead><tbody>{s.table.rows.map((row, r) => <tr key={r}>{row.map((cell, k) => k === 1 ? <th key={k} scope="row">{cell}</th> : <td key={k}>{cell}</td>)}</tr>)}</tbody></table></div>}</section>{figures(i)}</Fragment>)}
            {page.wontDo.length > 0 && <section id="expectations" className="expectations-panel"><p className="eyebrow">SETTING EXPECTATIONS</p><h2>What this will not do</h2><ul>{page.wontDo.map((li, i) => <li key={i}>{li}</li>)}</ul></section>}
            <section id="questions" className="article-faq"><p className="eyebrow">A LITTLE MORE CLARITY</p><h2>Frequently asked questions</h2>{page.faqs.map(f => <details key={f.q}><summary>{f.q}<span aria-hidden="true">+</span></summary><p>{f.a}</p></details>)}</section>
            {page.sources.length > 0 && <section id="sources" className="source-panel"><p className="eyebrow">GO A LITTLE DEEPER</p><h2>Sources</h2><ul>{page.sources.map(s => <li key={s.url}><a href={s.url} rel="noopener" className="text-link">{s.label}<span aria-hidden="true"> ↗</span></a></li>)}</ul><p>Links checked on {page.updated ? formatDate(page.updated) : page.published ? formatDate(page.published) : REVIEWED_LABEL}. References support the research and examples discussed above.</p></section>}
            {page.kind === 'insight' && page.slug !== 'insights/best-digital-marketing-experts-to-hire-in-dubai' && <AuthorProfile />}
          </div>
        </div>
      </div>
      <section className="related-section section-shell"><p className="eyebrow">KEEP EXPLORING</p><h2>Related pages</h2><div className="related-grid">{page.related.map(slug => <Link to={`/${slug}`} key={slug}><span>{labelFor(slug)}</span><span aria-hidden="true">↗</span></Link>)}</div></section>
      <div className="section-shell content-next-step"><section className="expertise-panel"><h2>{page.kind === "case-study" ? "Discuss a similar project" : "Discuss your website with me"}</h2><p>Share your website and the customers or enquiries you want to reach.</p><a className="btn-primary" href={projectLink}>Message me on WhatsApp ↗</a></section></div>
    </article>
  );
}

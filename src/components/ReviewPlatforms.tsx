// Decorative stars in the hero (a design element). No rating, count, platform or review schema is asserted, and screen readers skip them.
export function ReviewPlatforms() {
  return <div className="hero-review-preview" aria-hidden="true">
    <div className="review-preview-rating"><span className="review-stars">{[0, 1, 2, 3, 4].map(i => <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z" /></svg>)}</span></div>
  </div>;
}

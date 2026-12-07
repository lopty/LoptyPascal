// A labelled design placeholder. No rating, count or review schema is asserted.
export function ReviewPlatforms() {
  return <div className="hero-review-preview" aria-label="Review layout preview">
    <div className="review-preview-rating"><span className="review-stars" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1L12 2Z" /></svg>)}</span><small>Review preview</small></div>
    <div className="review-platform-marks">{[['Google', 'google'], ['Trustpilot', 'trustpilot'], ['G2', 'g2']].map(([name, file]) => <span key={file}><img src={`/platforms/${file}.svg`} width="20" height="20" alt={`${name} platform logo`} /><span>{name}</span></span>)}</div>
  </div>;
}

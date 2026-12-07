// Platform logos in the hero. No stars, rating, count or review schema is asserted.
export function ReviewPlatforms() {
  return <div className="hero-review-preview">
    <div className="review-platform-marks">{[['Google', 'google'], ['Trustpilot', 'trustpilot'], ['G2', 'g2']].map(([name, file]) => <span key={file}><img src={`/platforms/${file}.svg`} width="20" height="20" alt={`${name} platform logo`} /><span>{name}</span></span>)}</div>
  </div>;
}

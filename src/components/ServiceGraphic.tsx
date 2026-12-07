// Decorative process illustrations. These are diagrams, not reported client results.
export function ServiceGraphic({ variant }: { variant: number }) {
  return <div className={`service-graphic graphic-${variant}`} aria-hidden="true">
    {variant === 0 ? <>
      <div className="signal-lines"><i /><i /><i /></div>
      <div className="mini-browser">
        <div className="mini-browser-bar"><i /><i /><i /><span /></div>
        <div className="mini-title" /><div className="mini-line" /><div className="mini-line short" />
        <div className="mini-answer"><b>LP</b><div><i /><i /></div><span>✓</span></div>
      </div>
      <div className="signal-platforms">{['chatgpt', 'perplexity', 'gemini'].map(name => <span key={name}><img src={`/platforms/${name}.svg`} width="30" height="30" alt={`${name} logo`} /></span>)}</div>
    </> : variant === 1 ? <>
      <div className="journey-step"><span>◎</span><i /><i /></div>
      <div className="journey-connector" />
      <div className="journey-step"><span>↗</span><i /><i /></div>
      <div className="journey-connector" />
      <div className="journey-step journey-complete"><span>✓</span><i /><i /></div>
    </> : <>
      <div className="brief-sheet brief-back"><i /><i /><i /></div>
      <div className="brief-sheet brief-front"><div className="brief-heading"><span>✓</span><i /></div><i /><i /><div className="brief-checks"><b>✓</b><i /><b>✓</b><i /><b>✓</b><i /></div></div>
      <span className="brief-seal">↗</span>
    </>}
  </div>;
}

import { CONTACT, PROFILES } from '../site';

const profile = (label: string) => PROFILES.find(p => p.label === label)!.url;
const SOCIAL = [
  { name: 'Facebook', color: '#1877F2', url: profile('Facebook'), path: 'M24 12a12 12 0 1 0-13.9 11.85v-8.38H7.05V12h3.05V9.36c0-3 1.8-4.67 4.53-4.67 1.31 0 2.69.23 2.69.23v2.96h-1.52c-1.49 0-1.96.93-1.96 1.87V12h3.33l-.53 3.47h-2.8v8.38A12 12 0 0 0 24 12Z' },
  { name: 'LinkedIn', color: '#0A66C2', url: CONTACT.linkedin, path: 'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z' },
  { name: 'X (Twitter)', color: '#000000', url: profile('X'), path: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.25 6.93 6.06-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z' },
];

// Platform logos and the social profiles in the hero. No stars, rating, count or review schema is asserted.
export function ReviewPlatforms() {
  return <div className="hero-review-preview">
    <div className="review-platform-marks">{[['Google', 'google'], ['Trustpilot', 'trustpilot'], ['G2', 'g2']].map(([name, file]) => <span key={file}><img src={`/platforms/${file}.svg`} width="20" height="20" alt={`${name} platform logo`} /><span>{name}</span></span>)}</div>
    <div className="hero-social">{SOCIAL.map(s => <a key={s.name} href={s.url} rel="me noopener" target="_blank" aria-label={`Lopty Pascal on ${s.name}`} title={s.name} style={{ color: s.color }}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.path} /></svg></a>)}</div>
  </div>;
}

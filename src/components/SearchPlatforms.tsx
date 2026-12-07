// Brand marks exported from Prezlo's landing-studio/AILogos component.
const platforms = [
  ['ChatGPT', 'chatgpt'], ['Perplexity', 'perplexity'], ['Gemini', 'gemini'],
  ['Claude', 'claude'], ['Copilot', 'copilot'], ['Grok', 'grok'],
  ['DeepSeek', 'deepseek'], ['Meta AI', 'meta-ai'], ['Google', 'google'], ['Bing', 'bing'],
];

export function SearchPlatforms() {
  return <div className="search-platforms section-shell">
    <p className="eyebrow">AI SEARCH & SEARCH ENGINES</p>
    <div className="platform-marquee"><ul aria-label="AI and search platforms">{platforms.map(([name, file]) => <li key={file}>
      <img src={`/platforms/${file}.svg`} width="28" height="28" alt={`${name} platform logo`} />
      <span>{name}</span>
    </li>)}</ul><ul className="platform-marquee-copy" aria-hidden="true">{platforms.map(([name, file]) => <li key={file}><img src={`/platforms/${file}.svg`} width="28" height="28" alt={`${name} platform logo`} /><span>{name}</span></li>)}</ul></div>
  </div>;
}

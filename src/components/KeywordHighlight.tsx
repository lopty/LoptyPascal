const keywords = [
  'AI SEO expert in Dubai', 'Lead generation in Dubai', 'SEO expert in Dubai',
  'SEO services in Dubai', 'Google Ads management in Dubai', 'AI SEO and GEO',
  'AI SEO for service providers', 'digital marketing consultant', 'digital marketing',
  'AI lead generation', 'AI recommendations', 'Google AI Overviews', 'trust signals',
  'buyer questions', 'lead generation', 'case studies', 'ChatGPT', 'Perplexity',
  'AI SEO', 'GEO', 'SEO',
];

/** Emphasise an existing phrase without rewriting any heading text. */
export function KeywordHighlight({ text, phrase }: { text: string; phrase?: string }) {
  const candidates = [...keywords, ...(phrase && phrase.length <= 65 ? [phrase] : [])]
    .sort((a, b) => b.length - a.length)
    .map(value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const match = new RegExp(`\\b(?:${candidates.join('|')})(?:[’']s)?\\b`, 'i').exec(text);
  if (!match) return <>{text}</>;
  return <>{text.slice(0, match.index)}<mark className="keyword-highlight">{match[0]}</mark>{text.slice(match.index + match[0].length)}</>;
}

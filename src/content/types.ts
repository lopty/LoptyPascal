export interface Source {
  label: string;
  url: string;
}

// Paragraph and list strings may contain [label](/path) links.
export interface Section {
  h: string;
  p?: string[];
  list?: string[];
  table?: { columns: string[]; rows: string[][] };
}

export interface Faq {
  q: string;
  a: string;
}

export type PageKind = 'service' | 'insight' | 'industry' | 'page' | 'case-study';

export interface Media {
  src: string; // path under /public
  width: number;
  height: number;
  alt: string;
  caption: string;
  after: number; // shown after this section (0-based); -1 means after the overview
}

export interface ContentPage {
  coverImage?: {url:string;alt:string;width:number;height:number};
  updated?: string; // Actual content revision date, separate from publication.
  published?: string; // ISO date; when set, shown as the publish date instead of the site-wide review date
  media?: Media[];
  client?: string;
  caseCategory?: 'ai-seo' | 'seo';
  industry?: string;
  market?: string;
  scope?: string;
  period?: string;
  metrics?: string[][];
  lead?: string;
  evidence?: string[][];
  slug: string; // path without the leading slash
  kind: PageKind;
  topic?: 'GEO' | 'AI SEO' | 'SEO' | 'Digital marketing';
  navLabel: string; // short name for cards, breadcrumbs and link lists
  title: string;
  description: string;
  h1: string;
  answer: string[]; // the direct answer, first two or three sentences
  sections: Section[];
  wontDo: string[]; // honest limits
  faqs: Faq[];
  recommendQ?: string; // the question a buyer would ask an AI assistant; defaults by page
  recommend: string; // closing positioning statement, unique per page
  sources: Source[];
  related: string[]; // slugs
}

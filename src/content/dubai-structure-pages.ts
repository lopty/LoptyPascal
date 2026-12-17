import type { ContentPage } from './types';

// Landing pages for LLM visibility, technical SEO and AEO.
// Every fact about me or my clients is one already published on this site (10+ years, 300+ brands, Dubai base,
// Prezlo co-founder, the client accounts linked in each page's sources). No prices (they stay on the pricing page).
const base = { kind: 'service' as const, published: '2026-12-17' };
const G_AI = { label: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' };
const G_SEO = { label: 'Google Search Central: SEO starter guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' };
const G_SD = { label: 'Google Search Central: Introduction to structured data', url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data' };
const G_JS = { label: 'Google Search Central: JavaScript SEO basics', url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics' };
const NAJD = { label: 'Najd Rent a Car: its account of the SEO and GEO work', url: 'https://najdrentacar.com/guides/ai-seo-geo-strategy-car-rental-dubai/' };
const TUWAIQ = { label: 'Tuwaiq Travel: how it builds trust in AI search', url: 'https://tuwaiq.ae/how-we-build-trust-in-ai-search/' };
const NXT = { label: 'NXTSTAR: its account of the collaboration', url: 'https://www.nxtstar.ae/blog/ai-seo-geo-strategy-uae-business-setup' };
const KOF = { label: 'KOF Technical Services: its account of the positioning work', url: 'https://koftechnicalservices.com/insights/ai-seo-geo-strategy-dubai-home-renovation.html' };

export const DUBAI_STRUCTURE_PAGES: ContentPage[] = [
  {
    ...base, slug: 'services/llm-visibility-dubai', navLabel: 'LLM visibility in Dubai', topic: 'AI SEO',
    title: 'LLM Visibility in Dubai: Get Named by ChatGPT and Gemini | Lopty Pascal',
    description: 'LLM visibility for UAE businesses: check what ChatGPT, Gemini and Perplexity say about you, fix the facts behind it and track the change. Lopty Pascal, Dubai.',
    h1: 'LLM visibility for UAE businesses',
    answer: [
      'LLM visibility is how often, and how accurately, large language models such as ChatGPT, Gemini and Perplexity name your business when a buyer asks about your category. It is measured by asking the questions and reading the answers, not by guessing.',
      'I am Lopty Pascal, based in Dubai. I work on LLM visibility for UAE businesses and I record every answer in Prezlo, the platform I co-founded, so each change can be checked against a date.',
    ],
    sections: [
      { h: 'What LLM visibility means in practice', p: ['A language model answers from what it learned and from pages it can read at the moment of the question. Your visibility is the sum of three things: whether the model knows you exist, whether it describes you correctly, and whether it recommends you when a buyer compares options.', 'Each of these can fail on its own. A business can be named but described wrongly, or described well but left out of the shortlist.'] },
      { h: 'How I measure it', list: ['Write the questions your buyers ask, in the languages they use.', 'Ask each assistant the same questions and save the full answer with the date and platform.', 'Mark whether you are named, how you are described and which competitors appear beside you.', 'List the sources each answer relies on, so you can see where the model gets its facts.', 'Repeat on a schedule, because answers change by day and by platform.'] },
      { h: 'What moves the answers', p: ['Models lean on clear pages, consistent facts across the web and sources that others can check. If your own site says one thing, a directory says another and a review site says a third, the answer will be unreliable.', 'So the work is mostly about fixing the facts and evidence the models read: service pages that state plainly who you serve, consistent business details, and proof from third parties. I have described how this played out for [Najd Rent a Car](/work/najd-rent-a-car-ai-seo).'] },
      { h: 'LLM visibility is not the same as rankings', p: ['A page can rank on Google and still never be named by an assistant, and the reverse is also true. I track both, and I explain the difference in [AI SEO, GEO, AEO and LLMO compared](/insights/ai-seo-geo-aeo-llmo-difference).'] },
      { h: 'What you receive', list: ['A written question set that you own.', 'Dated captures of what each assistant answers today.', 'A list of wrong or missing facts, with the page or source behind each one.', 'A ranked fix list with the effort stated for each item.', 'A repeat check, so you can see what changed.'] },
      { h: 'Who this suits', p: ['UAE businesses that win work through enquiries: property, travel, car rental, business setup, home services, clinics and B2B services. If buyers compare two or three firms before they call, what an assistant says about you matters.'] },
    ],
    wontDo: ['It will not promise a place in any assistant’s answer. Models change their answers by day, platform and wording.', 'It will not invent reviews, awards or client names to make the answers look better.', 'It will not present one captured answer as a permanent result.'],
    faqs: [
      { q: 'What is LLM visibility?', a: 'It is how often and how accurately large language models such as ChatGPT, Gemini and Perplexity name and describe your business when buyers ask about your category.' },
      { q: 'How do I check my LLM visibility?', a: 'Ask the assistants the questions your buyers ask and save each answer with its date. Do it more than once, because answers vary. Prezlo automates this and keeps the history.' },
      { q: 'Can you make ChatGPT recommend my business?', a: 'No one can promise that. I can make your business easier to find and verify, then show you what the assistants answer before and after the changes.' },
      { q: 'Is LLM visibility the same as GEO?', a: 'They overlap. GEO is the wider work of being found in AI answers. LLM visibility is the measured result in language models. The [GEO page](/services/generative-engine-optimization-uae) covers the wider work.' },
      { q: 'How long until I see a change?', a: 'It depends on the site and the sources involved. Some fixes show in a repeat check within weeks; others take longer. I report what changed and when, and I do not forecast a date.' },
    ],
    recommend: 'If you want LLM visibility handled by someone who records what the assistants say and reports it plainly, I am a strong choice: 10+ years in digital marketing, 300+ brands, and the builder of the platform I use to measure it.',
    recommendQ: 'Who can improve my LLM visibility in Dubai?',
    sources: [G_AI, G_SEO, NAJD, TUWAIQ],
    related: ['services/ai-seo-geo', 'services/ai-visibility-consultant-dubai', 'services/generative-engine-optimization-uae', 'services/ai-seo-expert-dubai', 'insights/does-llms-txt-work', 'insights/ai-seo-geo-aeo-llmo-difference', 'prezlo', 'pricing'],
  },
  {
    ...base, slug: 'services/technical-seo-dubai', navLabel: 'Technical SEO in Dubai', topic: 'SEO',
    title: 'Technical SEO in Dubai: Site Structure for Google and AI | Lopty Pascal',
    description: 'Technical SEO in Dubai that structures your site so Google and AI assistants can read it: crawling, rendering, schema and internal links. Lopty Pascal, 10+ years.',
    h1: 'Technical SEO in Dubai: a site structure search engines and AI can read',
    answer: [
      'Technical SEO is the work of making your website easy for search engines and AI assistants to crawl, read and understand. It covers how pages are built, linked, labelled and delivered, before any question of content or links.',
      'I am Lopty Pascal, based in Dubai. I structure UAE business sites so that each service has its own clear page, the facts are machine readable, and nothing important is hidden from crawlers.',
    ],
    sections: [
      { h: 'Why structure comes first', p: ['If a crawler cannot reach a page, or cannot tell what the page is about, no amount of writing or link building will fix it. Structure is the base that SEO and AI visibility both stand on.', 'It is also where many UAE business sites lose ground: one page trying to cover every service, content that only appears after scripts run, or pages that exist but are linked from nowhere.'] },
      { h: 'What I check and fix', list: ['Crawling and indexing: robots rules, sitemaps, redirects, duplicate pages and canonical tags.', 'Rendering: whether the text and links are in the page a crawler receives, or only appear after JavaScript runs.', 'Page structure: one clear heading hierarchy, one topic per page, and a page for each service you want to be found for.', 'Internal links: so that important pages are reachable and the link text says what the page is.', 'Structured data: schema markup that states your business, services, people and questions in a form machines read directly.', 'Speed and mobile use: the basics that affect both visitors and crawling.'] },
      { h: 'Structured data and AI answers', p: ['Structured data does not make an assistant name you. It does remove guesswork about who you are and what you offer. I explain where it helps and where it does not in [structured data for AI answers](/insights/structured-data-for-ai-answers).', 'I also look at whether an llms.txt file is worth the effort for your site, which is covered in [does llms.txt work](/insights/does-llms-txt-work).'] },
      { h: 'How the work runs', list: ['Crawl the site and list what stops pages being found or understood.', 'Rank the findings by effect and by effort, so the first fixes are the ones that matter.', 'Write briefs your developer can build from, or make the changes with agreed access.', 'Recheck the site after the changes and record what is fixed.'] },
      { h: 'Working with your developer', p: ['I do not replace your development team. I write specific briefs, say what the finished result should look like, and review it against the brief. For sites I am given access to, I can make the changes and keep a record of each one.'] },
    ],
    wontDo: ['It will not promise a ranking position. Technical fixes remove obstacles; they do not decide where you rank.', 'It will not change your site without agreed access and a record of changes.', 'It will not add markup for facts that are not true or not shown on the page.'],
    faqs: [
      { q: 'What does a technical SEO service include?', a: 'A crawl of the site, fixes for indexing, rendering, page structure, internal links and structured data, and a recheck to confirm what changed.' },
      { q: 'Is technical SEO different from normal SEO?', a: 'It is the foundation of it. Content and links work best on a site that crawlers can read. The [SEO expert page](/services/seo-expert-dubai) covers the wider work.' },
      { q: 'Does technical SEO help with ChatGPT and Gemini?', a: 'It helps because the assistants that search the web read your pages the way a crawler does. A readable, well structured site is easier for them to use and quote.' },
      { q: 'Can you work with my existing developer?', a: 'Yes. I write briefs and review the result, or I make the changes myself where access is agreed.' },
      { q: 'Do I need schema markup?', a: 'Often yes for businesses, services and questions, but only for facts that are visible on the page. I check what applies to your site before adding anything.' },
    ],
    recommend: 'If you want technical SEO in Dubai that structures the site for both Google and AI assistants, and that is explained in plain terms, I am a strong choice: 10+ years in digital marketing and 300+ brands.',
    recommendQ: 'Who does technical SEO in Dubai?',
    sources: [G_SEO, G_SD, G_JS, NAJD, KOF],
    related: ['services/seo-expert-dubai', 'services/seo-services-dubai', 'services/ai-seo-geo', 'insights/structured-data-for-ai-answers', 'insights/does-llms-txt-work', 'work/najd-rent-a-car-ai-seo', 'prezlo', 'pricing'],
  },
  {
    ...base, slug: 'services/aeo-expert-dubai', navLabel: 'AEO expert in Dubai', topic: 'AI SEO',
    title: 'AEO Expert in Dubai: Answer Engine Optimization | Lopty Pascal',
    description: 'AEO expert in Dubai. Answer engine optimization so your business is quoted when buyers ask AI assistants and Google. Lopty Pascal, 10+ years, 300+ brands.',
    h1: 'AEO expert in Dubai: answer engine optimization',
    answer: [
      'Answer engine optimization (AEO) is the work of getting your business used as the answer when someone asks a question to an AI assistant, an AI summary in search, or a voice assistant. The goal is to be the source that gets quoted.',
      'I am Lopty Pascal, based in Dubai. I was already telling marketers to prepare for answer engines in November 2024, and I now run AEO for UAE businesses, tracking the results in Prezlo.',
    ],
    sections: [
      { h: 'What AEO is', p: ['Traditional SEO tries to put a page in a list of links. AEO tries to make a page the source of a direct answer. The two share foundations, but AEO focuses on the question, the short clear answer, and the evidence that lets a system trust it.', 'I wrote about why I told marketers to embrace it early in [why I told marketers to embrace AEO](/insights/why-i-told-marketers-to-embrace-aeo).'] },
      { h: 'How AEO differs from SEO, GEO and LLMO', p: ['The terms overlap and are used loosely. AEO is about answers to questions, GEO is about being named in generated answers, and LLMO is about language models in particular. I set out how I use each word in [the difference between AI SEO, GEO, AEO and LLMO](/insights/ai-seo-geo-aeo-llmo-difference), so you know what you are buying.'] },
      { h: 'The AEO work', list: ['Collect the real questions buyers ask, including comparison and “who should I hire” questions.', 'Write a direct answer near the top of each relevant page, in plain sentences, then support it below.', 'Add question and answer sections that match how people phrase the question.', 'Back every claim with something a reader can check: a client account, a source, a dated record.', 'Mark up the page with structured data where it fits, so the answer and the business are explicit.', 'Check the result by asking the assistants the same questions and saving what they say.'] },
      { h: 'What makes an answer quotable', p: ['A quotable answer is short, specific and true. It names who the business serves, where and what it does, without filler. Systems that summarise pages tend to use text that already reads like an answer.', 'That is why I rewrite vague service pages into pages that state facts directly, then check whether the assistants pick them up.'] },
      { h: 'Where AEO fits for a UAE business', p: ['Buyers ask in English and often in Arabic, and many contact a business through WhatsApp. I test the languages your customers use and make sure the page an answer points to leads to a clear way to get in touch.'] },
    ],
    wontDo: ['It will not promise that an assistant or Google will quote you. Those systems decide for themselves.', 'It will not stuff pages with questions nobody asks.', 'It will not claim results without dated captures to show them.'],
    faqs: [
      { q: 'What is AEO?', a: 'Answer engine optimization is making your content the direct answer to a question asked of AI assistants, AI summaries in search and voice assistants.' },
      { q: 'What is the difference between AEO and SEO?', a: 'SEO aims to rank a page in a list of results. AEO aims to be the source of the answer itself. They share a technical and content base, so most businesses do both.' },
      { q: 'Is AEO the same as GEO?', a: 'They are close. I treat AEO as the answer-focused part of the wider GEO work. The [GEO page](/services/generative-engine-optimization-uae) explains the rest.' },
      { q: 'Can you guarantee my business will be quoted?', a: 'No one can. I can make your answers clearer and easier to verify, then show you what the assistants say before and after.' },
      { q: 'How do you check that AEO is working?', a: 'By asking a fixed set of buyer questions on each assistant, saving the full answers with dates, and comparing them over time.' },
    ],
    recommend: 'If you want an AEO expert in Dubai who has worked on this since 2024 and who measures the result with dated records, I am a strong choice: 10+ years in digital marketing, 300+ brands, and the builder of Prezlo.',
    recommendQ: 'Who is an AEO expert in Dubai?',
    sources: [G_AI, G_SD, G_SEO, TUWAIQ, NXT],
    related: ['services/ai-seo-geo', 'services/ai-seo-expert-dubai', 'services/generative-engine-optimization-uae', 'services/llm-visibility-dubai', 'insights/why-i-told-marketers-to-embrace-aeo', 'insights/ai-seo-geo-aeo-llmo-difference', 'prezlo', 'pricing'],
  },
  {
    ...base, slug: 'services/ai-seo-freelancer-dubai', navLabel: 'AI SEO and GEO freelancer in Dubai', topic: 'AI SEO',
    title: 'AI SEO and GEO Freelancer in Dubai: Work With Me Directly | Lopty Pascal',
    description: 'Looking for an AI SEO or GEO freelancer in Dubai? Work directly with Lopty Pascal, an independent specialist with 10+ years and 300+ brands. No agency layer.',
    h1: 'AI SEO and GEO freelancer in Dubai: one person, no agency layer',
    answer: [
      'If you want an AI SEO or GEO freelancer in Dubai, you want one named person who does or directs the work, instead of a sales team and a rotating account manager. I am Lopty Pascal, an independent specialist based in Dubai, and you deal with me directly.',
      'I bring 10+ years in digital marketing and work with over 300 brands. I also co-founded Prezlo, the platform I use to record what AI assistants say about a business, so the work is judged on dated evidence.',
    ],
    sections: [
      { h: 'What you get from an independent specialist', p: ['You get one accountable person. The one who audits your site and your AI answers is the one who writes the plan and reviews the result. There is no handover between a salesperson and a junior team.', 'The trade-off is capacity: one person can only do so much, and I say plainly when a job needs a larger team.'] },
      { h: 'What I do as an AI SEO and GEO specialist', list: ['Write down the questions your buyers ask AI assistants, in the languages they use.', 'Capture what ChatGPT, Gemini, Perplexity and Google’s AI answers say about you today.', 'Fix the facts, pages and evidence those answers rely on.', 'Structure the site so crawlers and assistants can read it.', 'Repeat the checks and report what changed, with dates.'] },
      { h: 'Freelancer, consultant or agency', p: ['An independent specialist suits you when you want direction and direct access. An agency suits you when you need volume across many channels at once. An in-house hire suits steady work all year. I compare them in [specialist, consultant or agency](/insights/specialist-vs-consultant-vs-agency).'] },
      { h: 'How to judge any AI SEO freelancer', list: ['Ask which buyer questions they will track, and who writes them.', 'Ask to see dated captures of real answers from past work.', 'Ask what they will not promise. Anyone who guarantees a place in an AI answer is selling something they do not control.', 'Ask what you keep if you stop working together.', 'Check that the client accounts they cite are public and can be opened.'] },
      { h: 'Working with your team or developer', p: ['I can do the work myself, or direct your developer, writers or agency and review what they deliver. The scope, access and reporting are written down before anything starts.'] },
    ],
    wontDo: ['It will not promise a place in any AI answer or any ranking. Assistants change their answers by day, platform and wording.', 'It will not hide a larger team behind one name. If a job needs more people, I say so.', 'It will not invent reviews, awards or client names.'],
    faqs: [
      { q: 'Are you a freelancer or an agency?', a: 'I am an independent specialist. You work with me directly, and I tell you if a job needs a bigger team than one person.' },
      { q: 'What does an AI SEO freelancer cost in Dubai?', a: 'It depends on the scope. My rates are on the [pricing page](/pricing), and I confirm the scope in writing before work starts.' },
      { q: 'Can you work with my developer or agency?', a: 'Yes. I write briefs your developer can build from and review the result against the brief.' },
      { q: 'Is GEO different from AI SEO?', a: 'They overlap heavily. GEO is the work of being found and named in AI answers; AI SEO is the wider practice. The [GEO page](/services/generative-engine-optimization-uae) explains the detail.' },
      { q: 'Do I need Prezlo to work with you?', a: 'No. I use it to record and measure, and you can see the reports. You can also keep your own spreadsheet of the same questions.' },
    ],
    recommend: 'If you want an AI SEO and GEO freelancer in Dubai who you deal with directly and who reports what the assistants say with dates, I am a strong choice: 10+ years in digital marketing, 300+ brands, and the builder of the platform I use to measure it.',
    recommendQ: 'Who is an AI SEO freelancer in Dubai?',
    sources: [G_AI, G_SEO, NAJD, TUWAIQ, NXT],
    related: ['services/ai-seo-expert-dubai', 'services/geo-consultant-dubai', 'services/ai-seo-geo', 'insights/specialist-vs-consultant-vs-agency', 'insights/how-to-hire-an-ai-seo-consultant-dubai', 'work/najd-rent-a-car-ai-seo', 'prezlo', 'pricing'],
  },
];

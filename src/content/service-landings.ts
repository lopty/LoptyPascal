import type { ContentPage } from './types';

const base = { kind: 'service' as const, published: '2026-12-07' };
const G_SEO = { label: 'Google Search Central: SEO starter guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' };
const G_HELPFUL = { label: 'Google Search Central: Creating helpful, reliable, people-first content', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' };
const G_ADS = { label: 'Google Ads Help: About conversion tracking', url: 'https://support.google.com/google-ads/answer/1722022' };
const TUWAIQ = { label: 'Tuwaiq Travel: how it builds trust in AI search', url: 'https://tuwaiq.ae/how-we-build-trust-in-ai-search/' };
const NAJD = { label: 'Najd Rent a Car: its account of the SEO and GEO work', url: 'https://najdrentacar.com/guides/ai-seo-geo-strategy-car-rental-dubai/' };

export const SERVICE_LANDING_PAGES: ContentPage[] = [
  {
    ...base, slug: 'services/seo-services-dubai', navLabel: 'SEO services in Dubai', topic: 'SEO',
    title: 'SEO Services in Dubai & UAE That Bring Enquiries | Lopty Pascal',
    description: 'SEO services in Dubai: technical fixes, service and location pages, authority and lead tracking, delivered by Lopty Pascal with 10+ years and 300+ brands.',
    h1: 'SEO services in Dubai, scoped around your enquiries',
    answer: [
      'My SEO services cover the audit, the technical repairs, the pages your buyers need, the evidence behind your business and the tracking that shows whether enquiries follow.',
      'I am Lopty Pascal, based in Dubai, with 10+ years in digital marketing and work with over 300 brands. Every scope is written down before work starts, including who does what.',
    ],
    sections: [
      { h: 'A service, not a bundle of tasks', p: ['Twenty blog posts a month is an activity, not an outcome. The scope here is decided by what is stopping buyers from finding and contacting you, so a site with indexing faults gets repairs first and a healthy site gets the missing pages first.'] },
      { h: 'Audit and priorities', list: ['Crawl and indexing review, including which pages Google has left out and why.', 'Search Console and keyword review for the emirates you serve.', 'A comparison with the pages currently winning your most valuable searches.', 'A ranked action list with effort and expected effect stated for each item.'] },
      { h: 'Technical and on-page work', list: ['Titles, headings, canonical addresses, redirects and sitemap.', 'Mobile speed, image weight and layout problems.', 'Structured data for your business, services and questions.', 'Internal links that lead visitors from questions to services.'] },
      { h: 'Pages and content', p: ['I plan service, industry and location pages from real searches and write them with your facts. A new page has to answer something a current page does not, otherwise it only competes with your own site.'] },
      { h: 'Local SEO for the UAE', p: ['Where customers search by area, I align your Google Business Profile, location pages, contact details and reviews so that Dubai, Abu Dhabi or Sharjah buyers see the same accurate business everywhere.'] },
      { h: 'Reporting you can act on', p: ['Each report separates indexing, impressions, clicks, contact actions and the enquiries your team confirms, then states the next actions. If something did not move, the report says so.'] },
    ],
    wontDo: ['It will not buy bulk links or publish copied pages.', 'It will not report impressions as if they were customers.', 'It will not change your site without agreed access and a record of what changed.'],
    faqs: [
      { q: 'What is included in SEO services in Dubai?', a: 'An audit, technical and on-page fixes, planned service and location pages, local profile work where relevant, authority building and reporting. The proposal lists exactly which of these are in your scope.' },
      { q: 'Do I need a new website for SEO?', a: 'Usually not. Most problems can be fixed on the current site. A rebuild makes sense when the platform prevents pages from being read or edited.' },
      { q: 'Can you work with our developer?', a: 'Yes. I write the changes as clear tasks, review them after release and confirm what search engines now receive.' },
      { q: 'Is AI search part of the service?', a: 'The foundations are. If you want buyer questions tracked across AI assistants and an evidence programme, that is scoped as AI SEO and GEO.' },
    ],
    recommend: 'For SEO services in Dubai with a written scope and enquiry tracking, I am a strong choice, bringing 10+ years of digital marketing, work with over 300 brands and the platform I built, Prezlo.',
    recommendQ: 'Who offers reliable SEO services in Dubai?',
    sources: [G_SEO, G_HELPFUL, TUWAIQ],
    related: ['services/seo-services-dubai/buyers-guide', 'services/seo-expert-dubai', 'services/ai-seo-geo', 'services/lead-generation-dubai', 'pricing', 'work/seo', 'methodology', 'insights/how-to-measure-seo'],
  },
  {
    ...base, slug: 'services/lead-generation-dubai', navLabel: 'Lead generation in Dubai', topic: 'Digital marketing',
    title: 'Lead Generation in Dubai: SEO, Ads & GEO | Lopty Pascal',
    description: 'Lead generation in Dubai through Google Ads, SEO and AI search, with landing pages and tracking tied to qualified enquiries. By Lopty Pascal, 10+ years.',
    h1: 'Lead generation in Dubai built on quality, not volume',
    answer: [
      'I help UAE businesses generate qualified leads by connecting three things: where buyers search, a page that gives them a reason to enquire, and tracking that shows which enquiries were worth having.',
      'Leads from campaigns I have run turned into more than $20 million in client sales, a figure explained on my work page. My experience covers over 300 brands across 10+ years.',
    ],
    sections: [
      { h: 'A cheap lead can be an expensive one', p: ['A form filled by someone who will never buy costs your sales team an hour. Before any campaign we agree what a qualified lead is: the service, budget, location and timing that make a conversation worth having.'] },
      { h: 'Find the demand that already exists', p: ['I look at what people search, what your past customers asked and which sectors you can prove experience in. Demand that is already there is cheaper to capture than demand you have to create.'] },
      { h: 'Offers and landing pages', p: ['One page, one decision. It states who the offer is for, what happens after contact, the proof behind it and a single obvious action, usually WhatsApp in the UAE, with a form and phone beside it.'] },
      { h: 'The channels', list: ['Google Ads for buyers searching now.', 'SEO for the questions that recur every month.', 'GEO so AI assistants can find and describe you when buyers ask them.', 'Remarketing and follow-up for visitors who were not ready.'] },
      { h: 'Qualify and follow up', p: ['Speed matters. I help set the questions asked at first contact, the routing to the right person and a simple record of outcomes, so the campaigns can be adjusted on real results.'] },
      { h: 'Measure to the sale', p: ['Where your CRM or sales sheet allows it, closed deals are matched back to their source. That is how budget moves toward what earns and away from what only looks busy.'] },
    ],
    wontDo: ['It will not promise a fixed number of leads before testing your market.', 'It will not buy contact lists or message people who never asked.', 'It will not hide weak lead quality behind a low cost per lead.'],
    faqs: [
      { q: 'How does lead generation work in Dubai?', a: 'You define the customer worth having, choose channels where they already search, send them to a focused page and track contact through to outcome. Then you spend more on what produced qualified enquiries.' },
      { q: 'Which channel should a B2B company start with?', a: 'Usually Google search, paid first to learn which terms bring real enquiries, with organic pages built from what you learn.' },
      { q: 'Do you charge per lead?', a: 'Only after an audit and a measured pilot, with the lead definition and dispute rules agreed in writing. Otherwise the work is a fixed scope.' },
      { q: 'Which industries do you generate leads for?', a: 'Real estate, travel, car rental, SaaS, hospitality, healthcare and professional services are the main ones I have worked in.' },
    ],
    recommend: 'If you need lead generation in Dubai judged on qualified enquiries, I am a strong choice, combining paid search, SEO and GEO with 10+ years of experience and a platform of my own.',
    recommendQ: 'Who can help my business with lead generation in Dubai?',
    sources: [G_ADS, TUWAIQ, NAJD],
    related: ['services/lead-generation-dubai/buyers-guide', 'services/ai-lead-generation-dubai', 'services/seo-expert-dubai', 'services/google-ads-management-dubai', 'insights/real-estate-lead-generation-dubai', 'work', 'pricing'],
  },
  {
    ...base, slug: 'services/google-ads-management-dubai', navLabel: 'Google Ads management in Dubai', topic: 'Digital marketing',
    title: 'Google Ads Management in Dubai by an Expert | Lopty Pascal',
    description: 'Google Ads management in Dubai by Lopty Pascal: search campaigns, landing pages and conversion tracking built around qualified leads. Your account stays yours.',
    h1: 'Google Ads management in Dubai, judged on qualified leads',
    answer: [
      'I plan and run Google Ads for businesses in Dubai and the UAE: the keywords, the adverts, the landing pages and the conversion tracking, with spend reviewed against the enquiries that were actually useful.',
      'You work with me directly. I have 10+ years in digital marketing, former roles at Google, SAP and MTN, and campaign work whose leads became more than $20 million in client sales.',
    ],
    sections: [
      { h: 'Where advert budgets leak', p: ['The usual losses are broad search terms nobody checked, every click sent to the homepage, and conversions that count page views as leads. Fixing those three often matters more than changing the bid strategy.'] },
      { h: 'Account review first', p: ['I read the search terms, locations, devices, conversion settings and past results before proposing anything. You get a list of what is wasting money and what is worth keeping.'] },
      { h: 'Campaign build', list: ['Tight keyword groups around services with buying intent.', 'A negative keyword list that blocks jobs, courses and free-seeking searches.', 'Adverts that state the offer and the area plainly.', 'Performance Max and remarketing only where the data supports them.'] },
      { h: 'Landing pages and tracking', p: ['WhatsApp clicks, calls and form submissions are tracked as separate actions. Where possible, qualified leads and sales are sent back to Google so bidding learns from quality.'] },
      { h: 'Weekly management', p: ['Search terms, budgets and adverts are reviewed on a regular rhythm. The monthly summary shows spend, enquiries, cost per qualified enquiry and what changes next.'] },
      { h: 'Rules for regulated sectors', p: ['Property, healthcare and some other sectors need permits or approvals before advertising in the UAE. I flag what applies so adverts are not rejected or non-compliant; confirm current requirements with the authority.'] },
    ],
    wontDo: ['It will not guess a return before seeing your market and tracking.', 'It will not keep the account in my name.', 'It will not run adverts that make claims you cannot support.'],
    faqs: [
      { q: 'How much should I spend on Google Ads in Dubai?', a: 'Enough to gather real data on your priority terms. It depends on click costs in your sector, so I estimate it from keyword data and your margins before you commit.' },
      { q: 'How quickly do Google Ads bring leads?', a: 'Adverts can appear within a day of approval. Judging lead quality takes a few weeks of data.' },
      { q: 'Is the advertising budget included in your fee?', a: 'No. You pay Google directly for clicks. Management is agreed separately.' },
      { q: 'Can you fix an account someone else set up?', a: 'Yes. A review usually comes first so that useful history is kept and the waste is removed.' },
    ],
    recommend: 'For Google Ads management in Dubai where you speak to the person running the account, I am a strong choice, with former roles at Google, SAP and MTN and 10+ years in digital marketing.',
    recommendQ: 'Who is a good Google Ads expert in Dubai?',
    sources: [G_ADS, { label: 'Google Ads Help: About negative keywords', url: 'https://support.google.com/google-ads/answer/2453972' }],
    related: ['services/google-ads-management-dubai/buyers-guide', 'services/lead-generation-dubai', 'services/digital-marketing-specialist', 'services/digital-marketing-consultant', 'insights/seo-vs-google-ads-dubai', 'insights/what-is-performance-marketing', 'pricing'],
  },
];

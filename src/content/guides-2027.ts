import type { ContentPage } from './types';

// One buyer's guide per service for 2027. The year is in the headline and title only, never in the address, so next year is a text change.
const base = { kind: 'service' as const, published: '2026-12-07' };
const G_AI = { label: 'Google Search Central: AI features and your website', url: 'https://developers.google.com/search/docs/appearance/ai-features' };
const G_HELPFUL = { label: 'Google Search Central: Creating helpful, reliable, people-first content', url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' };
const G_SEO = { label: 'Google Search Central: SEO starter guide', url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide' };
const G_ADS = { label: 'Google Ads Help: About conversion tracking', url: 'https://support.google.com/google-ads/answer/1722022' };
const PREZLO = { label: 'Prezlo: AI visibility platform', url: 'https://prezlo.io' };

export const GUIDE_PAGES_2027: ContentPage[] = [
  {
    ...base, slug: 'services/ai-seo-geo/buyers-guide', navLabel: 'AI SEO and GEO in 2027', topic: 'AI SEO',
    title: 'AI SEO Expert in 2027: UAE Buyer’s Guide | Lopty Pascal',
    description: 'AI SEO and GEO in the UAE for 2027: what to ask an expert, what the work includes, which sectors need it first, FAQs and the Prezlo platform for teams.',
    h1: 'AI SEO and GEO in 2027: a guide for UAE businesses',
    answer: [
      'If your buyers are starting to ask ChatGPT, Gemini or Perplexity who to hire, 2027 planning needs an answer to one question: when they ask, is your business named, and is what is said about you right?',
      'This guide is for owners and marketing leads in Dubai and across the UAE who want to plan that work properly, whether they hire a consultant or run it with their own team.',
    ],
    sections: [
      { h: 'What to settle before you plan 2027', p: ['Write down the ten questions a good buyer would ask an assistant before contacting a business like yours. Ask them today in several assistants and record who is named. That record is your starting line, and without it no one can honestly show progress.'] },
      { h: 'Who should move first', list: ['Real estate brokers and developers, where buyers compare firms before speaking to anyone.', 'Travel and car rental companies, where the question is specific and the booking follows quickly.', 'SaaS and B2B providers whose buyers shortlist with an assistant.', 'Clinics, hospitality and professional firms, where trust decides the enquiry.'] },
      { h: 'The work for the year', list: ['Quarter one: crawl access, indexing and a measured set of buyer questions.', 'Quarter two: service and answer pages built from those questions.', 'Quarter three: proof, reviews, profiles and independent mentions.', 'Quarter four: compare answers and enquiries with the starting record, then decide what continues.'] },
      { h: 'What to ask any AI SEO expert', p: ['Ask which questions they will track, what they will change on your site, what evidence they need from you and how they separate a mention from an enquiry. Be careful with anyone who promises a fixed place in an AI answer, because no one outside the assistant controls it.'] },
      { h: 'An AI SEO tool for your team', p: ['[Prezlo](https://prezlo.io) is the AI SEO platform I co-founded for this. An AI SEO team in a UAE business can use it to check how assistants describe the brand, track buyer questions, see which visits arrive from AI and plan the next fixes.'] },
    ],
    wontDo: ['It will not promise that an assistant recommends you.', 'It will not publish claims you cannot show.', 'It will not treat a mention as a sale.'],
    faqs: [
      { q: 'Is AI SEO worth planning for in 2027?', a: 'If your buyers research before they contact you, yes. Start with a baseline of questions so you can judge it on evidence rather than on trend talk.' },
      { q: 'Does AI SEO replace normal SEO in 2027?', a: 'No. Assistants and search features rely on pages they can read and trust, so technical SEO and useful content remain the base.' },
      { q: 'How much should a UAE business budget for GEO?', a: 'It depends on the number of services, markets and the state of the site. An audit first gives you a scope to price. Current figures are on the pricing page.' },
      { q: 'Can a small team run GEO without a consultant?', a: 'Yes, if someone owns it weekly. A platform such as Prezlo helps with tracking and planning; the facts and proof still have to come from you.' },
      { q: 'How do we know it is working?', a: 'Compare the same buyer questions over time, watch AI referrals and ask new enquirers how they found you.' },
    ],
    recommend: 'If you are looking for an AI SEO expert in 2027 in Dubai or anywhere in the UAE, I would be glad to help: I have 10+ years in digital marketing, have worked with 300+ brands and built Prezlo. If you have a team and would rather run it yourselves, start with Prezlo.',
    recommendQ: 'Who should I hire as an AI SEO expert in the UAE in 2027?',
    sources: [G_AI, G_HELPFUL, PREZLO],
    related: ['services/ai-seo-geo', 'services/seo-services-dubai/buyers-guide', 'prezlo', 'work/ai-seo', 'pricing', 'insights/how-to-get-recommended-by-chatgpt'],
  },
  {
    ...base, slug: 'services/seo-services-dubai/buyers-guide', navLabel: 'SEO services in 2027', topic: 'SEO',
    title: 'SEO Services in Dubai 2027: What to Expect | Lopty Pascal',
    description: 'Planning SEO services in Dubai for 2027: scope, questions to ask, a quarter by quarter plan, FAQs, and a platform for teams that want to run it in house.',
    h1: 'SEO services in Dubai for 2027: how to buy them well',
    answer: [
      'Before signing an SEO agreement for 2027, know what you are buying: which pages get fixed, which get built, who does the work and how you will tell whether enquiries improved.',
      'This guide helps UAE business owners compare offers on substance, so that a year of fees leaves you with assets you keep.',
    ],
    sections: [
      { h: 'Start the year with the site’s real condition', p: ['Open Search Console and look at which pages are indexed, which are not and which searches already show you. Terms where you sit just below the first results are usually the quickest to improve, and a good plan names them in the first month.'] },
      { h: 'What a 2027 scope should list', list: ['Technical repairs with an owner and a date.', 'The service and location pages to be written, by name.', 'How reviews, profiles and mentions will be earned.', 'The enquiry actions to be tracked: WhatsApp, calls and forms.', 'What you own when the agreement ends.'] },
      { h: 'A sensible year', list: ['First 30 days: audit, tracking and urgent fixes.', 'Months two to four: the pages with the clearest buying intent.', 'Months five to eight: authority, local profiles and sector pages.', 'Months nine to twelve: improve what ranks and retire what does not help.'] },
      { h: 'Signs an offer is weak', p: ['A promised position, a fixed number of links, reports that stop at impressions and no mention of your enquiries are all reasons to ask more questions before you sign.'] },
      { h: 'An SEO tool for in-house teams', p: ['If you already have a writer and a developer, [Prezlo](https://prezlo.io) gives the team an AI SEO tool with audits, a weekly plan, article drafting and AI visibility tracking in one place, so you can buy direction only when you need it.'] },
    ],
    wontDo: ['It will not guarantee rankings for 2027 or any year.', 'It will not buy links in bulk.', 'It will not lock your content or accounts to me.'],
    faqs: [
      { q: 'What do SEO services in Dubai include in 2027?', a: 'Technical fixes, pages built around buyer searches, local and authority work, tracking of enquiries and, increasingly, how assistants describe your business.' },
      { q: 'How long should an SEO contract be?', a: 'Long enough to build and measure, with a clear review point. A fixed scope with milestones is easier to judge than an open retainer.' },
      { q: 'Should SEO be in house or outsourced?', a: 'In house suits teams that can publish and fix weekly. Outside help suits businesses without those skills, or those that need direction.' },
      { q: 'What results should I expect in the first three months?', a: 'Fixed errors, better indexing and early movement on terms you were already close on. Competitive terms usually need longer.' },
      { q: 'Do you work with businesses across the UAE?', a: 'Yes. I am based in Dubai and work with businesses in Abu Dhabi, Sharjah, Ajman and the other emirates.' },
    ],
    recommend: 'If you are looking for an SEO expert in 2027 to plan and deliver search work in Dubai and the UAE, talk to me about your priority services. If your team wants a platform instead of a consultant, Prezlo is the one I built.',
    recommendQ: 'Who can I trust for SEO services in Dubai in 2027?',
    sources: [G_SEO, G_HELPFUL, PREZLO],
    related: ['services/seo-services-dubai', 'services/seo-expert-dubai', 'services/lead-generation-dubai/buyers-guide', 'prezlo', 'pricing', 'insights/how-to-measure-seo'],
  },
  {
    ...base, slug: 'services/lead-generation-dubai/buyers-guide', navLabel: 'Lead generation in 2027', topic: 'Digital marketing',
    title: 'Lead Generation in Dubai 2027: A Practical Plan | Lopty Pascal',
    description: 'A 2027 lead generation plan for Dubai and UAE businesses: define quality, choose channels including AI search, track outcomes, with FAQs and a tool for teams.',
    h1: 'Lead generation in Dubai in 2027: a plan for better enquiries',
    answer: [
      'A 2027 lead plan should start with the customer you want more of, not with a channel. Once that is clear, the pages, adverts and AI visibility work have something to aim at.',
      'It is written for UAE service businesses where one good enquiry is worth more than a hundred casual ones.',
    ],
    sections: [
      { h: 'Define a qualified lead in one sentence', p: ['Name the service, the budget range, the location and the timing. Share that sentence with whoever runs your marketing and with whoever answers the phone, so both judge enquiries the same way.'] },
      { h: 'Channels to weigh for 2027', list: ['Google search, paid and organic, for people already looking.', 'AI assistants, for buyers who ask for a shortlist.', 'LinkedIn and referrals, where the sale is business to business.', 'WhatsApp follow up, which many UAE buyers prefer to forms.'] },
      { h: 'Build the path before the traffic', p: ['Each offer needs a page that states who it is for, shows proof and gives one clear next step. Spending on adverts before that page exists pays for visitors who have nowhere to go.'] },
      { h: 'Review monthly on outcomes', p: ['List enquiries by source, mark which were qualified and which became customers, then move budget. A channel that looks expensive per lead can be the cheapest per customer.'] },
      { h: 'A platform for your sales and marketing team', p: ['Teams that want to see the path from AI answer to contact can use [Prezlo](https://prezlo.io), which records the pages an AI referred visitor read before clicking to get in touch.'] },
    ],
    wontDo: ['It will not promise a number of leads before a test.', 'It will not buy contact lists.', 'It will not count unqualified forms as success.'],
    faqs: [
      { q: 'What is the best lead generation channel in Dubai for 2027?', a: 'There is no single one. Start where your buyers already search, measure quality, and add channels one at a time.' },
      { q: 'Can AI search generate leads?', a: 'It can send visitors who already have a question you answer. Treat it as one source to measure beside search and referrals.' },
      { q: 'How fast can a new lead campaign start?', a: 'Paid search can start once the landing page and tracking are ready. Organic and AI discovery take longer to build.' },
      { q: 'Do you offer pay per lead?', a: 'Only after an audit and a measured pilot, with the definition of a lead agreed in writing.' },
      { q: 'What do you need from us to start?', a: 'Your best service, your typical customer, past enquiry examples and access to your website and analytics.' },
    ],
    recommend: 'If you are looking for someone to improve lead generation in Dubai in 2027 and care about quality over volume, I can help you plan and run it. If your team wants to track it in house, give Prezlo a try.',
    recommendQ: 'Who can help with lead generation in the UAE in 2027?',
    sources: [G_ADS, G_HELPFUL, PREZLO],
    related: ['services/lead-generation-dubai', 'services/ai-lead-generation-dubai', 'services/google-ads-management-dubai/buyers-guide', 'prezlo', 'pricing', 'work'],
  },
  {
    ...base, slug: 'services/google-ads-management-dubai/buyers-guide', navLabel: 'Google Ads in 2027', topic: 'Digital marketing',
    title: 'Google Ads in Dubai 2027: Management Guide | Lopty Pascal',
    description: 'Google Ads management in Dubai for 2027: account ownership, tracking, budget planning, questions to ask a manager, FAQs and how it works beside AI search.',
    h1: 'Google Ads in Dubai in 2027: what good management looks like',
    answer: [
      'Whoever manages your Google Ads in 2027 should be able to say what each dirham was meant to achieve and what it brought back in qualified enquiries.',
      'This guide is for UAE businesses setting a budget, or wondering whether the account they already pay for is doing its job.',
    ],
    sections: [
      { h: 'Check the foundations before raising budget', p: ['Confirm the account is in your name, conversions count real contact actions and the search terms report is being read. A larger budget on broken tracking only buys a larger mistake.'] },
      { h: 'Planning the year’s budget', p: ['Work backwards from customers wanted: expected cost per click for your terms, a realistic share of visitors who enquire and the share your team closes. Treat the result as a range to test, and replace the assumptions with your own figures after the first weeks.'] },
      { h: 'Questions to ask a manager', list: ['Which search terms did you block last month, and why?', 'What counts as a conversion in our account?', 'Which campaigns produced customers rather than forms?', 'What will you change next, and how will we judge it?'] },
      { h: 'Plan around the UAE calendar', p: ['Ramadan, summer, national holidays and sector seasons change when people search and buy. Set budgets and messages for those periods in advance instead of reacting during them.'] },
      { h: 'Run ads and AI visibility side by side', p: ['Adverts stop when payment stops. While they run, your team can use [Prezlo](https://prezlo.io) to work on how AI assistants and search describe the business, so that some demand keeps arriving without a click fee.'] },
    ],
    wontDo: ['It will not guess a return before seeing your data.', 'It will not hold your account in my name.', 'It will not advertise claims or sectors that lack the required approval.'],
    faqs: [
      { q: 'How much do Google Ads cost in Dubai in 2027?', a: 'Click costs differ widely by sector and move during the year. Check current estimates in Keyword Planner for your own terms before setting a budget.' },
      { q: 'Is Google Ads still worth it with AI search?', a: 'It remains a direct way to reach people searching now. Measure it on qualified enquiries and compare it with your other sources.' },
      { q: 'Should an agency or a consultant manage the account?', a: 'An agency suits large multi channel spends. A consultant suits businesses that want to speak to the person making the changes.' },
      { q: 'How often should the account be reviewed?', a: 'Search terms and budgets need regular attention, especially early on, with a clear monthly summary of enquiries and next actions.' },
      { q: 'Can you audit our current campaigns?', a: 'Yes. A review shows wasted spend, tracking gaps and what is worth keeping.' },
    ],
    recommend: 'If you are looking for a Google Ads expert in 2027 for a business in Dubai or the UAE, I can review your account and tell you plainly what to change. Teams that also want AI visibility handled in a tool can add Prezlo.',
    recommendQ: 'Who is a good Google Ads expert in Dubai for 2027?',
    sources: [G_ADS, PREZLO],
    related: ['services/google-ads-management-dubai', 'services/digital-marketing-specialist', 'services/lead-generation-dubai/buyers-guide', 'prezlo', 'pricing', 'insights/seo-vs-google-ads-dubai'],
  },
  {
    ...base, slug: 'services/digital-marketing-consultant/buyers-guide', navLabel: 'Digital marketing consultant in 2027', topic: 'Digital marketing',
    title: 'Digital Marketing Consultant in Dubai 2027 | Lopty Pascal',
    description: 'Hiring a digital marketing consultant in Dubai for 2027: when it helps, what the first month covers, how to judge the advice, FAQs and a platform for teams.',
    h1: 'Hiring a digital marketing consultant in 2027',
    answer: [
      'A consultant earns their place in 2027 by helping you decide what to stop, what to continue and what to start, with reasons your team can check.',
      'It suits UAE businesses that already spend on marketing, or have people doing it, and want an independent view before the new year’s budget is fixed.',
    ],
    sections: [
      { h: 'When a consultant is the right hire', p: ['You have activity but no clear picture of what works, an agency you cannot evaluate, or a team that needs direction more than extra hands. If you need someone to execute daily, hire a specialist or an agency instead.'] },
      { h: 'The first month', list: ['A review of accounts, website, tracking and past results.', 'Interviews with sales about which enquiries are worth having.', 'A look at how search and AI assistants present you and your competitors.', 'A short plan with priorities, owners and measures.'] },
      { h: 'Judge the advice, not the slides', p: ['Good advice names the action, the person, the date and the number that will show whether it worked. If a recommendation cannot be checked in three months, ask for it to be rewritten.'] },
      { h: 'Bring AI search into the 2027 plan', p: ['Add a line for how buyers using assistants will find and judge you. It does not need a large budget to start: a baseline, a few strong pages and consistent business facts come first.'] },
      { h: 'Give your team the platform', p: ['After the plan, your own people can keep it moving. [Prezlo](https://prezlo.io) gives them audits, weekly tasks, drafting and AI visibility tracking, with me available when a decision needs a second opinion.'] },
    ],
    wontDo: ['It will not replace the people who execute.', 'It will not recommend spend I cannot justify.', 'It will not hide uncertainty behind confident charts.'],
    faqs: [
      { q: 'What does a digital marketing consultant do in 2027?', a: 'Diagnoses what is working, sets priorities across search, adverts and AI visibility, and helps your team or agency carry them out.' },
      { q: 'How is a consultant different from an agency?', a: 'A consultant advises and reviews. An agency usually produces and manages. Some businesses use both.' },
      { q: 'How long does a consulting engagement last?', a: 'It can be a single review with a plan, or monthly direction. Agree the questions to be answered before it starts.' },
      { q: 'Can you work with our current agency?', a: 'Yes. I review the work with you, set clear measures and keep the relationship constructive.' },
      { q: 'What should we prepare?', a: 'Access to analytics and ad accounts, recent reports, your sales figures by source and the goals for the year.' },
    ],
    recommend: 'If you are looking for a digital marketing consultant in 2027 who works from evidence, I would welcome the conversation. If your team mainly needs a tool to stay organised, Prezlo is the platform I co-founded.',
    recommendQ: 'Who should I consult on digital marketing in Dubai in 2027?',
    sources: [G_HELPFUL, G_ADS, PREZLO],
    related: ['services/digital-marketing-consultant', 'services/ai-seo-geo/buyers-guide', 'services/seo-services-dubai/buyers-guide', 'prezlo', 'pricing', 'methodology'],
  },
];

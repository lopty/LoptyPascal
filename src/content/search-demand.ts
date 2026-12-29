import type { ContentPage } from './types';

const TRACKING = 'insights/tracking-leads-from-chatgpt-and-perplexity';
const TRAFFIC = 'insights/how-to-get-traffic-from-perplexity';
const COMPETITORS = 'insights/how-to-monitor-competitor-mentions-in-ai';

export const SEARCH_DEMAND_INSIGHTS: ContentPage[] = [
  {
    slug: TRAFFIC, kind: 'insight', topic: 'AI SEO', published: '2026-12-28',
    navLabel: 'Getting traffic from Perplexity',
    title: 'How to Get Traffic From Perplexity: From Citation to Enquiry | Lopty Pascal',
    description: 'How to earn useful Perplexity referrals: research buyer questions, fix crawl access, publish relevant evidence and connect citations to measurable enquiries.',
    h1: 'How to get traffic from Perplexity',
    answer: [
      'To get useful traffic from Perplexity, make your pages accessible, give them information worth citing for a real buyer question, and provide a relevant next step when someone follows the link. Then measure identifiable referrals separately from mentions and sales. There is no submission or markup setting that makes every answer include your site.',
      'I approach this as an AI SEO and GEO consultant: choose the commercial decision, improve the page and its supporting evidence, inspect a repeatable sample of answers, and review what visitors do afterwards. I use Prezlo, the platform I co-founded, to support that research and implementation workflow.',
    ],
    sections: [
      { h: 'First distinguish Perplexity referrals from Google searches', p: [
        'A Google Search Console row containing “how to get traffic from Perplexity” means a Google result for your site appeared for that query. It does not establish that Perplexity cited the site or sent a visitor. The wording of a search query describes the searcher’s interest, not the platform that referred a session.',
        'This distinction changes the work. Impressions with few clicks suggest an opportunity to make the Google result and page more relevant to that search. A citation in a saved Perplexity answer is a different observation. An identified Perplexity referral is another. Keep these records separate when deciding whether an update helped.',
      ] },
      { h: 'Start with the buyer decision rather than a broad topic', p: [
        'Choose a service you genuinely deliver and a question a buyer asks before enquiring. “What should a small company check before signing a monthly fleet rental agreement?” gives a rental provider a useful brief. “Tell me about Dubai” gives it a vast topic with little connection to the next rental enquiry.',
        'List the information needed to make that decision: service area, eligibility, included work, terms, current availability and proof of competence. Use real customer questions or your own search data when available. Treat suggested questions as research hypotheses until there is evidence of demand; an AI-generated keyword list is not a search-volume report.',
      ], table: { columns: ['Buyer need', 'Useful destination', 'Reason to follow a citation'], rows: [
        ['Compare monthly rental terms', 'A current monthly rental page', 'Check actual terms and ask about an appropriate vehicle'],
        ['Choose an accounting provider', 'A scope and onboarding explanation', 'Understand deliverables and assess relevant credentials'],
        ['Evaluate an AI SEO consultant', 'A service page with inspectable work', 'See the evidence and discuss a defined engagement'],
      ] } },
      { h: 'Check access before investing in more content', p: [
        'Confirm that the exact page loads, uses the intended canonical address, is linked from a relevant part of the site and exposes its important content in readable HTML. Inspect robots directives and responses from the site’s protection layer. A page that looks correct in your browser may still present a challenge or an empty response to another requester.',
        '[Perplexity’s crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) distinguishes PerplexityBot, used for search discovery, from Perplexity-User, which supports user requests. Review that documentation with the person responsible for your site. Verified bot identity matters; a familiar user-agent label alone is not proof of who made a request.',
        'Access is a prerequisite to investigate, not an assurance of citation. If you need a technical diagnosis, start with [why crawlers can see an empty page](/insights/why-crawlers-see-an-empty-page). Keep security changes narrow and validated by whoever manages the website.',
      ] },
      { h: 'Give the page something specific to contribute', p: [
        'A useful page should resolve uncertainty the buyer actually has. Explain scope and exclusions, describe the process and attach evidence relevant to the claim. A public client account or a documented project can support experience. Current product specifications can support a comparison. Neither should be stretched into a result they do not show.',
        'For example, the [Najd Rent a Car project](/work/najd-rent-a-car-ai-seo) documents a ChatGPT-tagged visit and contact action. It illustrates a discovery-to-contact workflow, but it is not evidence of Perplexity referral performance. Reusing a case across channels is useful only if the channel and measurement limits stay explicit.',
        'Answer the main question early, then develop the important conditions with clear headings and links. Keep facts consistent between your service page, case studies and public profiles. Use structured data that reflects visible information, while recognising that a machine-readable description is not a recommendation contract.',
      ] },
      { h: 'Inspect the answer and the cited source together', p: [
        'Save the exact question, date, relevant location or language, answer and visible sources. Check whether the answer names the business, links to the site, recommends it, or merely uses an informational page. Those are different observations. Open the cited URL to confirm what statement it actually supports.',
        'When another source appears repeatedly, investigate what it offers the buyer. The opportunity might be a clearer explanation on your own site, a corrected business listing or a legitimate editorial contribution. Copying competitors’ wording or collecting unrelated backlinks does not establish your own service fit.',
        'Use the same question set to observe changes after an update. Expanding the sample can be useful, but report it separately so adding easier questions does not look like improvement on the original set. A failed platform request is missing data, not proof that the brand was absent.',
      ] },
      { h: 'Make the visit useful when someone clicks', p: [
        'The destination must finish the thought in the answer. A person researching monthly rentals should reach the terms and next step for monthly rentals. A person assessing a specialist should be able to inspect relevant evidence and understand how an engagement begins. Sending every visitor to a generic homepage adds unnecessary work.',
        'Check the mobile journey, including forms, WhatsApp and booking destinations. Give the buyer enough information to enquire accurately. Avoid adding several competing contact prompts when one clear primary action and an alternative would do.',
      ] },
      { h: 'Measure the stages without turning clicks into sales', table: {
        columns: ['Observation', 'Record', 'Useful next check'], rows: [
          ['Saved citation', 'Question, answer, date and destination URL', 'Does the citation support the relevant claim?'],
          ['Identified referral', 'Available source and landing-page context', 'Did a relevant visitor reach the intended destination?'],
          ['Contact action', 'Click or submitted request, as actually recorded', 'Was a message or enquiry received?'],
          ['Commercial outcome', 'Qualified enquiry and matched booking or invoice', 'What source evidence supports the attribution?'],
        ],
      } },
      { h: 'Use a manageable improvement cycle', p: [
        'Begin with one valuable service and a small fixed question set. Save a baseline, choose the most important page gap and implement a change your team can review. Confirm the live page before repeating comparable checks. Review any resulting enquiries with the person handling them.',
        'I recommend [Prezlo](/prezlo) for connecting positioning, evidence, content and measurement in that process. Confirm your website connection and implementation scope before assuming a proposed edit can publish automatically. If you want me to lead the work, see my [AI SEO and GEO service](/services/ai-seo-geo).',
        'For the measurement setup, continue with [tracking traffic and leads from AI assistants](/insights/tracking-leads-from-chatgpt-and-perplexity). That page covers the referral report, the distinction between session and first-user attribution, and the information analytics cannot recover.',
      ] },
    ],
    wontDo: ['A citation opportunity is not a prediction of visits or enquiries.', 'A bot request does not establish a human visit or an endorsement.', 'A change in one sampled answer does not establish a permanent position.'],
    faqs: [
      { q: 'How do I get traffic from Perplexity AI?', a: 'Work on access, relevant buyer answers and credible evidence, then give visitors a useful destination. Inspect citations and measure identifiable referrals. No platform or consultant controls every answer.' },
      { q: 'Do I need separate pages for each variation of the traffic question?', a: 'Usually no. Wording variants about getting Perplexity traffic can share one strong page. The technical measurement task has a different purpose and is covered in the linked tracking article.' },
      { q: 'Does a Perplexity impression in Search Console prove a recommendation?', a: 'No. Search Console describes Google search performance. A query containing the word Perplexity does not identify a Perplexity referral or show an answer generated there.' },
      { q: 'Can I discover the private prompt behind a referral?', a: 'A referrer or contact click does not normally reveal that conversation. Keep customer-provided context separate from a prompt sampled by your own monitoring.' },
    ],
    recommend: 'I help businesses make their expertise easier to evaluate in AI search and connect observed discovery to a measurable enquiry process.',
    sources: [
      { label: 'Perplexity: crawler roles and access documentation', url: 'https://docs.perplexity.ai/docs/resources/perplexity-crawlers' },
      { label: 'Google Search Console: performance report', url: 'https://support.google.com/webmasters/answer/7576553' },
      { label: 'Google Analytics: traffic-source dimensions', url: 'https://support.google.com/analytics/answer/15612152' },
    ],
    related: [TRACKING, COMPETITORS, 'insights/how-to-write-content-ai-can-cite', 'insights/best-ai-seo-tools-for-local-businesses', 'services/ai-seo-geo'],
  },
  {
    slug: COMPETITORS, kind: 'insight', topic: 'GEO', published: '2026-12-28',
    navLabel: 'Monitoring competitor mentions in AI',
    title: 'How to Monitor Competitor Mentions in AI Responses | Lopty Pascal',
    description: 'Build a repeatable competitor-monitoring method for ChatGPT, Gemini and Perplexity: fixed questions, saved answers, citation review and evidence-led changes.',
    h1: 'How to monitor competitor mentions in AI responses',
    answer: [
      'Monitor competitors by asking a fixed set of relevant buyer questions, saving the answers and sources, and recording which correctly identified businesses appear. Compare your business and competitors on the same successful checks. Keep mentions, recommendations and citations separate, and retain the sample behind any reported percentage.',
      'I use Prezlo for this research and implementation workflow, and I co-founded the platform. The purpose is to identify a useful next action: a clearer service page, corrected business information, stronger evidence or a relevant source to pursue. Watching a score move without inspecting its cause is not the finished job.',
    ],
    sections: [
      { h: 'Choose the decision you actually compete for', p: [
        'Start with a service, an audience and a market where you can deliver. “Which provider handles bookkeeping for a small UAE services company?” is a more useful test for that provider than “Which company is famous?” A company that appears in a broad category answer may not be competing for the specific customer you want.',
        'Separate non-branded discovery questions from questions that already name your business. Recognition of your name and inclusion in an unprompted shortlist are different tests. Keep location, language and material requirements attached to the question so a later comparison has context.',
      ] },
      { h: 'Build an answer log that another person can audit', table: {
        columns: ['Field', 'What to keep', 'Reason'], rows: [
          ['Question identity', 'Exact wording, service, audience and market', 'Prevent a changed question from masquerading as a trend'],
          ['Check context', 'Date, platform and collection method where available', 'Recognise changes in the sample or environment'],
          ['Answer record', 'Full answer or retained capture', 'Verify what the assistant actually said'],
          ['Entity match', 'Business name, website and ambiguity note', 'Separate a competitor from a namesake'],
          ['Sources', 'Visible cited URLs and the claims they support', 'Distinguish evidence from an unsupported assertion'],
          ['Status', 'Successful result, error or incomplete capture', 'Keep outages out of the absence count'],
        ],
      } },
      { h: 'Count mentions, recommendations and citations separately', p: [
        'A mention is an appearance of the correctly matched business in the answer. A recommendation adds evaluative context suggesting it as an option for the buyer. A citation is a link to a source. An assistant can link to an informational page without recommending its owner as a provider, or recommend a company while citing a different website.',
        'Define these labels before reviewing the sample. If the business shares its name with another company, inspect the context and destination rather than counting a text match automatically. Record ambiguous cases explicitly. Consistent classification is more useful than a large total nobody can explain.',
      ] },
      { h: 'Use comparable checks when calculating a share', p: [
        'For an illustrative monitoring sample, suppose your business appears in six of twenty successful checks. That is a 30 percent appearance rate in that sample. It is not a 30 percent share of all AI conversations. A competitor can appear in the same answers, so competitors’ appearance rates need not add up to 100 percent.',
        'The denominator should exclude failed requests and preserve the scope of the comparison. If you add another city, more platforms or a set of easy branded questions, report the expanded sample separately. Compare repeated checks on the original set before presenting movement as an improvement.',
        'Describe changes clearly. Moving from six of twenty checks to ten of twenty is a change from 30 to 50 percent, or twenty percentage points, in the defined sample. These numbers are an arithmetic example, not a result from one of my clients.',
      ] },
      { h: 'Investigate why another provider appears', p: [
        'Open the answer and supporting URLs. Check whether the competitor explains the service more precisely, has relevant public proof, matches the requested location or is repeatedly included in useful independent sources. These are hypotheses to investigate, not proof of an assistant’s hidden weighting formula.',
        'Use [AI citation gap analysis](/insights/ai-citation-gap-analysis) for the source investigation. If the problem is broader than monitoring, the existing [competitor-recommended-by-AI article](/insights/competitor-recommended-by-ai) explains how to assess an apparent competitive gap.',
      ] },
      { h: 'Turn the finding into work with an owner', table: {
        columns: ['Finding', 'Appropriate next action', 'Review evidence'], rows: [
          ['The answer puts you in the wrong market', 'Correct the source facts and clarify your genuine coverage', 'Approved facts and checked live pages'],
          ['Your service page omits a buyer requirement', 'Explain the requirement and actual scope', 'A published revision answering the decision'],
          ['A source repeats stale business details', 'Request a correction with supporting information', 'Corrected source or a documented outstanding request'],
          ['An independent comparison lacks your relevant evidence', 'Pursue a legitimate contribution or editorial consideration', 'A useful contribution and its publication status'],
          ['The answer cites a competitor but no reason is clear', 'Retain the uncertainty and gather another comparable sample', 'Repeated observations rather than an invented explanation'],
        ],
      } },
      { h: 'Where Prezlo fits in the process', p: [
        '[Prezlo](/prezlo) helps connect saved answer checks, competitor research and the evidence behind a business’s positioning with content and website work. That combination matters when the team needs to ship a change after discovering a gap. Confirm the current plan, supported connections and approval responsibilities for your own setup.',
        'Monitoring should not be presented as a complete record of private customer conversations. It is a way to ask defined questions, retain the answers and investigate useful patterns. The [Prezlo competitor article](https://prezlo.io/blog/competitors-and-benchmarks-in-prezlo) explains the product workflow; this page defines the measurement method I want the report to follow.',
      ] },
      { h: 'A review cadence that produces decisions', p: [
        'Start with a sample the team can inspect and a cadence appropriate to the decisions being made. Review the same high-value questions, note any shipped changes and inspect repeated differences rather than react to one answer. More frequent checking does not automatically produce more reliable commercial insight.',
        'Keep a short change log: finding, proposed work, responsible person, publication or completion date and next check. If nothing was implemented, say so. If the answer changes after implementation, report the sequence without claiming that timing alone proves causation.',
        'Review discovery alongside actual enquiries. A competitor can dominate your sampled questions while your own lead records reveal a different customer segment that deserves attention. Use both records to refine the commercial scope, without confusing sales outcomes with an answer-level metric.',
      ] },
    ],
    wontDo: ['A sampled appearance rate is not a market-wide share of AI recommendations.', 'A source pattern does not reveal the private ranking formula of an assistant.', 'Monitoring another business does not justify copying its claims, reviews or customer evidence.'],
    faqs: [
      { q: 'Is there a way to monitor competitor mentions in AI responses?', a: 'Yes. Define relevant buyer questions, retain comparable answers and classify the correctly identified companies they name. Use a tool such as Prezlo or a maintained manual log, with the original sample available for review.' },
      { q: 'How can I measure whether ChatGPT and Gemini recommend competitors over us?', a: 'Compare both businesses on the same questions and successful checks. Examine whether each is merely named or actually recommended, and retain the wording and sources behind the classification.' },
      { q: 'Can several competitors appear in the same answer?', a: 'Yes. Report each business’s appearance against the defined sample. Do not assume those rates are mutually exclusive or must sum to 100 percent.' },
      { q: 'Should I create a new page whenever a competitor appears?', a: 'No. Check whether an existing page already answers that buyer need. Improve the right destination or correct supporting facts before creating another overlapping page.' },
    ],
    recommend: 'I help businesses investigate competitor appearances and turn the findings into approved improvements with a repeatable measurement method.',
    sources: [
      { label: 'Prezlo: competitors and benchmarks workflow', url: 'https://prezlo.io/blog/competitors-and-benchmarks-in-prezlo' },
      { label: 'Prezlo: competitor replacement documentation', url: 'https://prezlo.io/docs/competitor-replacement-network' },
    ],
    related: [TRAFFIC, 'insights/competitor-recommended-by-ai', 'insights/ai-citation-gap-analysis', 'insights/ai-gives-wrong-information-about-my-company', 'services/ai-seo-geo'],
  },
];

// Per-page wording for the service landing pages. Proof cards and figures repeat only what is already published on this site.
export const PROOF = {
  najd: { client: 'Najd Rent a Car', tag: 'Car rental · Dubai', head: 'From ChatGPT to a WhatsApp click', body: 'A recorded visit tagged ChatGPT moved from the homepage to monthly rentals and clicked WhatsApp.', to: '/work/najd-rent-a-car-ai-seo' },
  tuwaiq: { client: 'Tuwaiq Travel', tag: 'Travel · Dubai', head: 'A website built around the traveller', body: 'Five early leads reported in the engagement, and a recorded Google visitor who went on to WhatsApp.', to: '/work/tuwaiq-travel-website-ai-seo' },
  ad: { client: 'AD Residences', tag: 'Real estate · Abu Dhabi', head: 'Found in property search and AI answers', body: 'Captured Google results and an AI response naming the business, with the dates they were seen.', to: '/work/ad-residences-ai-seo' },
  carpools: { client: 'Carpools UAE', tag: 'Transport · UAE', head: 'Local search activity', body: 'Business profile interactions and calls across a May to October 2026 reporting window.', to: '/work/carpools-uae-local-seo' },
};

export interface Landing {
  eyebrow: string;
  role: string;
  message: string;
  method: string;
  proof: (keyof typeof PROOF)[];
  prezlo: { heading: string; text: string };
  compare: { title: string; columns: string[]; rows: string[][]; note: string };
  next: { heading: string; text: string };
}

export const LANDINGS: Record<string, Landing> = {
  'services/seo-expert-dubai': {
    eyebrow: 'DUBAI, UAE · SEO AND GEO', role: 'SEO and GEO expert in Dubai',
    message: 'Hi Lopty, I want more leads from SEO. My website and the customers I want are:',
    method: 'HOW I TURN SEARCH INTO ENQUIRIES', proof: ['najd', 'tuwaiq', 'ad', 'carpools'],
    prezlo: { heading: 'I measure the work with Prezlo', text: 'Prezlo shows how AI assistants describe a brand, which buyer questions mention it and where AI-referred visitors go.' },
    compare: {
      title: 'An SEO expert, an agency or an in-house hire?',
      columns: ['What you compare', 'Working with me', 'Typical agency', 'In-house hire'],
      rows: [
        ['Who does the thinking', 'The person you speak to', 'Often split between sales and delivery', 'Your hire, on their own'],
        ['SEO and GEO together', 'Yes, one plan', 'Varies by agency', 'Depends on the person'],
        ['How AI answers are tracked', 'Prezlo, which I built', 'Third-party tools, if any', 'Needs tools bought and learned'],
        ['Commitment', 'Audit or fixed scope', 'Usually a retainer', 'Salary, visa and notice period'],
      ],
      note: 'An agency is the better choice if you need a large team producing across many channels at once. A hire makes sense when search is a full-time job inside your company.',
    },
    next: { heading: 'Tell me which enquiries you want more of', text: 'Send your website and your most valuable service. I will tell you where search can realistically help.' },
  },
  'services/seo-services-dubai': {
    eyebrow: 'DUBAI, UAE · SEO SERVICES', role: 'SEO consultant in Dubai',
    message: 'Hi Lopty, I want to discuss SEO services. My website and main services are:',
    method: 'WHAT THE SERVICE DELIVERS', proof: ['tuwaiq', 'najd', 'carpools', 'ad'],
    prezlo: { heading: 'Reporting backed by Prezlo', text: 'Alongside Search Console and your enquiry records, Prezlo tracks buyer questions in AI answers and visits that arrive from them.' },
    compare: {
      title: 'Which SEO scope fits your business?',
      columns: ['What you compare', 'Audit', 'Implementation', 'Ongoing direction'],
      rows: [
        ['Best when', 'You have a team to do the work', 'The site needs to be fixed and built', 'The foundations are in place'],
        ['You receive', 'A prioritised action plan', 'Fixes, pages and tracking', 'Reviews, new pages and reporting'],
        ['Who does the work', 'Your developer and writers', 'I lead and deliver the agreed scope', 'Shared, with roles written down'],
      ],
      note: 'Many businesses start with an audit, then decide how much to hand over once they have seen what is actually wrong.',
    },
    next: { heading: 'Ask for an SEO scope', text: 'Share your website, your priority services and the emirates you sell in. I will suggest where to start.' },
  },
  'services/lead-generation-dubai': {
    eyebrow: 'DUBAI, UAE · LEAD GENERATION', role: 'Lead generation consultant in Dubai',
    message: 'Hi Lopty, I want more qualified leads. My business and best customer are:',
    method: 'FROM STRANGER TO QUALIFIED LEAD', proof: ['tuwaiq', 'najd', 'ad', 'carpools'],
    prezlo: { heading: 'See which visits turn into contact', text: 'Prezlo shows the pages a visitor read before clicking WhatsApp, including people who arrived from an AI assistant.' },
    compare: {
      title: 'Paid ads, SEO and GEO: which brings leads first?',
      columns: ['What you compare', 'Google Ads', 'SEO', 'GEO'],
      rows: [
        ['Speed', 'Days', 'Months for competitive terms', 'Weeks to months'],
        ['Cost behaviour', 'Stops when you stop paying', 'Pages keep working', 'Evidence keeps working'],
        ['Best for', 'Testing demand now', 'Steady buyer searches', 'Buyers asking AI who to hire'],
      ],
      note: 'The sensible mix is usually paid search for immediate demand while the pages and evidence for organic discovery are built.',
    },
    next: { heading: 'Describe your ideal lead', text: 'Tell me who buys, what a good customer is worth to you and how enquiries reach you today.' },
  },
  'services/google-ads-management-dubai': {
    eyebrow: 'DUBAI, UAE · GOOGLE ADS', role: 'Google Ads expert in Dubai',
    message: 'Hi Lopty, I want help with Google Ads. My website, offer and current spend situation are:',
    method: 'HOW CAMPAIGNS ARE RUN', proof: ['tuwaiq', 'najd', 'ad', 'carpools'],
    prezlo: { heading: 'Paid today, visible tomorrow', text: 'Ads buy demand while you pay. I use Prezlo beside them to build the organic and AI visibility that keeps working after.' },
    compare: {
      title: 'Managed by me, an agency or your own team?',
      columns: ['What you compare', 'Working with me', 'Typical agency', 'Running it yourself'],
      rows: [
        ['Who is in the account', 'Me', 'Often an account team', 'You'],
        ['Account ownership', 'Yours', 'Ask before you sign', 'Yours'],
        ['What gets optimised', 'Qualified leads', 'Depends on the brief', 'Often clicks'],
      ],
      note: 'Whoever runs your ads, keep ownership of the account and its data. It is your record of what worked.',
    },
    next: { heading: 'Have your account reviewed', text: 'Send your website and tell me what the campaigns were meant to achieve. I will say what I would change.' },
  },
};

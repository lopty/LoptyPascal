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
  'services/ai-seo-expert-dubai': {
    eyebrow: 'DUBAI, UAE · AI SEO', role: 'AI SEO expert in Dubai',
    message: 'Hi Lopty, I want my business named by AI assistants. My website and services are:',
    method: 'HOW I GET A BUSINESS NAMED BY AI', proof: ["najd","tuwaiq","ad","carpools"],
    prezlo: { heading: 'Every answer is recorded', text: 'Prezlo saves what each assistant answers to your buyer questions, with the date and platform, so changes can be checked.' },
    compare: {
      title: 'An AI SEO expert, an agency or an in-house hire?',
      columns: ["What you compare","Working with me","Typical agency","In-house hire"],
      rows: [["Who does the thinking","The person you speak to","Often split between sales and delivery","Your hire, on their own"],["Evidence of AI answers","Dated captures in Prezlo","Varies by agency","Needs tools bought and learned"],["SEO and AI together","One plan","Varies","Depends on the person"],["Commitment","Audit or fixed scope","Usually a retainer","Salary, visa and notice period"]],
      note: 'An agency fits better when you need a large team producing across many channels at once.',
    },
    next: { heading: 'Tell me which questions your buyers ask', text: 'Send your website and your main service. I will show you what the assistants answer today.' },
  },
  'services/generative-engine-optimization-uae': {
    eyebrow: 'UAE · GEO', role: 'Generative engine optimization in the UAE',
    message: 'Hi Lopty, I want GEO for my UAE business. My website and services are:',
    method: 'WHAT GEO CHANGES IN PRACTICE', proof: ["najd","tuwaiq","ad","carpools"],
    prezlo: { heading: 'A fixed question set', text: 'Prezlo repeats the same buyer questions across assistants, so changes in what they say are comparable over time.' },
    compare: {
      title: 'GEO, SEO or both?',
      columns: ["What you compare","SEO","GEO","Both together"],
      rows: [["Aim","Appear in search results","Be named and described in AI answers","One plan for both"],["Main work","Technical base, pages, links","Facts, evidence, answer checks","Shared foundations first"],["How it is judged","Rankings, clicks, enquiries","Mentions, correct descriptions, visits","Reported separately"]],
      note: 'Most UAE businesses need both. The shared base is a readable site and clear facts.',
    },
    next: { heading: 'Ask for a GEO check', text: 'Share your website and the questions buyers ask. I will tell you what the assistants say now.' },
  },
  'services/ai-visibility-consultant-dubai': {
    eyebrow: 'DUBAI, UAE · AI VISIBILITY', role: 'AI visibility consultant in Dubai',
    message: 'Hi Lopty, I want an AI visibility audit. My website and competitors are:',
    method: 'WHAT THE AUDIT SHOWS', proof: ["najd","ad","tuwaiq","carpools"],
    prezlo: { heading: 'The audit runs on Prezlo', text: 'Prezlo records the answer, the platform and the date for every question, and lists which sources the answers rely on.' },
    compare: {
      title: 'Audit yourself or hire a consultant?',
      columns: ["What you compare","Do it yourself","Tool only","With me"],
      rows: [["What you get","Answers you collect by hand","A dashboard of mentions","Findings, causes and a fix list"],["Source analysis","Manual","Depends on the tool","Included"],["Fixes","Your own","Not included","Planned and directed"]],
      note: 'If you have time and know the facts to check, a manual audit is a fair start.',
    },
    next: { heading: 'Request an AI visibility audit', text: 'Send your website and your main competitors. I will tell you what is in scope.' },
  },
  'services/geo-consultant-dubai': {
    eyebrow: 'DUBAI, UAE · GEO CONSULTING', role: 'GEO consultant in Dubai',
    message: 'Hi Lopty, I want a GEO consultant. My website and team setup are:',
    method: 'HOW THE ENGAGEMENT WORKS', proof: ["najd","tuwaiq","ad","carpools"],
    prezlo: { heading: 'Independent measurement', text: 'Prezlo reports what assistants answer, separate from whoever produces the content.' },
    compare: {
      title: 'Consultant, specialist or agency?',
      columns: ["What you compare","GEO consultant","Specialist","Agency"],
      rows: [["You get","Direction and review","A delivered task","Production at volume"],["Best when","Priorities are unclear","One job needs doing","Many channels at once"],["Commitment","Light","Per task","Usually a retainer"]],
      note: 'Pick the agency if you need volume. Pick a consultant if you need the right priorities.',
    },
    next: { heading: 'Tell me about your team', text: 'Send your website and who currently works on it. I will suggest what to direct and what to hand over.' },
  },
  'services/ai-seo-geo-consulting-dubai': {
    eyebrow: 'DUBAI, UAE · AI SEO AND GEO CONSULTING', role: 'AI SEO and GEO consultant in Dubai',
    message: 'Hi Lopty, I want AI SEO and GEO consulting. My website and goal are:',
    method: 'FOUR WAYS TO ENGAGE', proof: ["najd","tuwaiq","ad","carpools"],
    prezlo: { heading: 'One system across every format', text: 'Whichever format you choose, Prezlo tracks the same question set, so audit, sprint and ongoing work are comparable.' },
    compare: {
      title: 'Which format fits?',
      columns: ["What you compare","Audit","Fixed sprint","Ongoing direction"],
      rows: [["Best when","You have a team to do the work","The site needs building or repair","Foundations are in place"],["You receive","A ranked action plan","Fixes, pages and tracking","Reviews, pages and reporting"],["Who does the work","Your team","I lead the agreed scope","Shared, with roles written down"]],
      note: 'Many clients start with the audit and decide next steps once they see the findings.',
    },
    next: { heading: 'Choose a format', text: 'Share your website and goal. I will suggest where to start.' },
  },
  'services/digital-marketing-audit-and-strategy-dubai': {
    eyebrow: 'DUBAI, UAE · AUDIT AND STRATEGY', role: 'Digital marketing consultant in Dubai',
    message: 'Hi Lopty, I want a digital marketing audit. My website and channels are:',
    method: 'WHAT THE AUDIT COVERS', proof: ["tuwaiq","najd","carpools","ad"],
    prezlo: { heading: 'Tracking checked first', text: 'Prezlo adds AI visibility to the audit, so the plan covers search and assistants together.' },
    compare: {
      title: 'Audit only, or audit and strategy?',
      columns: ["What you compare","Audit report","Audit and strategy","Ongoing direction"],
      rows: [["You receive","Findings","Findings and a ranked plan","Plan, reviews and reporting"],["Who acts","Your team","Your team or agencies","Shared with me"],["Best when","You know how to fix things","You need priorities","You want an accountable lead"]],
      note: 'Findings without a plan are rarely acted on, so the plan is part of the work.',
    },
    next: { heading: 'Ask for an audit', text: 'Share your website, your channels and your goal. I will tell you the scope.' },
  },
  'services/ai-seo-geo/buyers-guide': {
    eyebrow: "AI SEO AND GEO · 2027", role: "AI SEO and GEO expert",
    message: "Hi Lopty, I am planning AI SEO for 2027. My website is:",
    method: "PLANNING AI SEARCH FOR 2027", proof: ["najd","ad","tuwaiq","carpools"],
    prezlo: { heading: "A platform for your team", text: "Prezlo checks how assistants describe you, tracks buyer questions and shows visits that arrive from AI." },
    compare: { title: "Consultant, platform or both?", columns: ["What you compare","Work with me","Use Prezlo","Both"], rows: [["Best when","You want it planned and led","Your team will do the work","You want direction and a system"],["Tracking","I run it and report","Your team runs it","Shared"],["Writing and fixes","Agreed in scope","Your team, with drafts","Split by agreement"]], note: "Choose by who will do the weekly work. A tool with no owner changes nothing." },
    next: { heading: "Plan your AI search year", text: "Send your website and the questions your buyers ask. I will show you where you stand." },
  },
  'services/seo-services-dubai/buyers-guide': {
    eyebrow: "SEO SERVICES · 2027", role: "SEO consultant in Dubai",
    message: "Hi Lopty, I am planning SEO services for 2027. My website is:",
    method: "BUYING SEO FOR 2027", proof: ["tuwaiq","najd","carpools","ad"],
    prezlo: { heading: "Run your SEO from one place", text: "Prezlo brings audits, a weekly plan, drafting and visibility tracking together for in-house teams." },
    compare: { title: "Retainer, fixed scope or in house?", columns: ["What you compare","Monthly retainer","Fixed scope","In-house team"], rows: [["You pay for","Time","Named deliverables","Salaries and tools"],["Easy to judge","Only with clear measures","Yes, at each milestone","Depends on management"],["Suits","Ongoing publishing","Fixes and foundations","Businesses that publish often"]], note: "Whichever you choose, put the pages, owners and measures in writing before the year starts." },
    next: { heading: "Scope your 2027 SEO", text: "Share your site and priority services and I will suggest a starting scope." },
  },
  'services/lead-generation-dubai/buyers-guide': {
    eyebrow: "LEAD GENERATION · 2027", role: "lead generation consultant",
    message: "Hi Lopty, I am planning leads in 2027. My website is:",
    method: "PLANNING LEADS FOR 2027", proof: ["tuwaiq","najd","ad","carpools"],
    prezlo: { heading: "See what happens after the click", text: "Prezlo records the path an AI referred visitor takes up to the contact action." },
    compare: { title: "Where should the first budget go?", columns: ["What you compare","Paid search","Organic and AI","Referrals"], rows: [["Speed","Fast","Slower","Unpredictable"],["Control","High while paying","Builds over time","Low"],["Best use","Testing demand","Steady discovery","Closing trust"]], note: "Most businesses need one fast source and one that compounds." },
    next: { heading: "Describe the lead you want", text: "Tell me your best service and customer, and how enquiries reach you now." },
  },
  'services/google-ads-management-dubai/buyers-guide': {
    eyebrow: "GOOGLE ADS · 2027", role: "Google Ads expert in Dubai",
    message: "Hi Lopty, I am planning Google Ads in 2027. My website is:",
    method: "RUNNING ADS WELL IN 2027", proof: ["tuwaiq","najd","ad","carpools"],
    prezlo: { heading: "Organic visibility beside paid", text: "Prezlo helps a team improve how AI assistants and search describe the business while adverts run." },
    compare: { title: "Three ways to manage the account", columns: ["What you compare","Consultant","Agency","Yourself"], rows: [["Who changes things","The person you speak to","An account team","You"],["Time from you","Low","Low","High"],["Learning stays","Shared with you","Often with the agency","With you"]], note: "Ask for the search terms report whoever you choose. It shows where the money went." },
    next: { heading: "Get your account reviewed", text: "Send your website and what the campaigns were meant to achieve." },
  },
  'services/digital-marketing-consultant/buyers-guide': {
    eyebrow: "CONSULTING · 2027", role: "digital marketing consultant",
    message: "Hi Lopty, I am planning consulting in 2027. My website is:",
    method: "DECIDING WELL FOR 2027", proof: ["tuwaiq","najd","ad","carpools"],
    prezlo: { heading: "Keep the plan moving", text: "Prezlo turns priorities into weekly tasks and tracks how the brand appears in AI answers." },
    compare: { title: "Consultant, agency or new hire?", columns: ["What you compare","Consultant","Agency","New hire"], rows: [["You get","Direction and review","Production","Daily ownership"],["Commitment","Light","Retainer","Salary and visa"],["Best when","Priorities are unclear","Output is the gap","The role is full time"]], note: "Be honest about whether you lack direction or hands, because they are different purchases." },
    next: { heading: "Review your 2027 plan with me", text: "Bring your current plan or last year’s results and the goal for next year." },
  },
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
  'services/llm-visibility-dubai': {
    eyebrow: 'UAE · LLM VISIBILITY', role: 'LLM visibility for UAE businesses',
    message: 'Hi Lopty, I want to know what ChatGPT and Gemini say about my business. My website is:',
    method: 'HOW LLM VISIBILITY IS MEASURED', proof: ['najd', 'tuwaiq', 'ad', 'carpools'],
    prezlo: { heading: 'Every answer is saved', text: 'Prezlo asks the same buyer questions on each assistant and saves the answer, the platform and the date, so a change can be checked.' },
    compare: {
      title: 'Check it by hand, use a tool or work with me?',
      columns: ['What you compare', 'By hand', 'Tool only', 'With me'],
      rows: [['What you get', 'A few answers you collect yourself', 'A dashboard of mentions', 'Findings, causes and a fix list'], ['Repeat checks', 'Easy to forget', 'Automatic', 'Scheduled and reported'], ['Fixing the cause', 'Your own', 'Not included', 'Planned and directed']],
      note: 'If you have time and know the facts to check, a manual check is a fair start.',
    },
    next: { heading: 'Ask what the assistants say about you', text: 'Send your website and the questions buyers ask. I will show you the answers as they stand today.' },
  },
  'services/technical-seo-dubai': {
    eyebrow: 'DUBAI, UAE · TECHNICAL SEO', role: 'Technical SEO in Dubai',
    message: 'Hi Lopty, I want my site structure checked. My website is:',
    method: 'WHY STRUCTURE COMES FIRST', proof: ['najd', 'tuwaiq', 'carpools', 'ad'],
    prezlo: { heading: 'Structure you can recheck', text: 'Prezlo scans a site for the issues that block crawling and understanding, and lists what to fix first.' },
    compare: {
      title: 'Fix it in house, with your developer or with me?',
      columns: ['What you compare', 'In house', 'Developer alone', 'With me'],
      rows: [['Knowing what to fix', 'Needs SEO knowledge', 'Needs a clear brief', 'Ranked list with reasons'], ['Building the fix', 'Your team', 'Your developer', 'Briefs, or changes with agreed access'], ['Checking it worked', 'Manual', 'Often skipped', 'Recheck and record']],
      note: 'A capable developer plus a clear brief is often all that is needed.',
    },
    next: { heading: 'Have your site structure reviewed', text: 'Send your website and tell me which services you want to be found for. I will say what is in the way.' },
  },
  'services/aeo-expert-dubai': {
    eyebrow: 'DUBAI, UAE · AEO', role: 'AEO expert in Dubai',
    message: 'Hi Lopty, I want my business quoted as the answer. My website and services are:',
    method: 'WHAT AEO IS', proof: ['najd', 'tuwaiq', 'ad', 'carpools'],
    prezlo: { heading: 'Test the answers, not guesses', text: 'Prezlo repeats your buyer questions on the assistants and keeps what each one answered, so you can see whether the page is being used.' },
    compare: {
      title: 'AEO, SEO or both?',
      columns: ['What you compare', 'SEO', 'AEO', 'Both together'],
      rows: [['Aim', 'Rank a page in a list', 'Be the source of the answer', 'One plan for both'], ['Main work', 'Technical base, pages, links', 'Questions, direct answers, evidence', 'Shared foundations first'], ['Judged by', 'Rankings, clicks, enquiries', 'Whether you are quoted', 'Both, with dates']],
      note: 'Most UAE businesses need both. The shared base is a readable site and clear facts.',
    },
    next: { heading: 'Ask for an AEO check', text: 'Share your website and the questions buyers ask. I will tell you which answers you are missing from.' },
  },
  'services/ai-seo-freelancer-dubai': {
    eyebrow: 'DUBAI, UAE · INDEPENDENT SPECIALIST', role: 'AI SEO and GEO freelancer in Dubai',
    message: 'Hi Lopty, I am looking for an AI SEO and GEO specialist. My website and goal are:',
    method: 'WHAT YOU GET FROM AN INDEPENDENT SPECIALIST', proof: ['najd', 'tuwaiq', 'ad', 'carpools'],
    prezlo: { heading: 'Evidence you can open', text: 'The platform I built keeps each captured answer with its platform and date, so you can read what the assistants said before and after the work.' },
    compare: {
      title: 'Specialist, agency or in-house hire?',
      columns: ['What you compare', 'Working with me', 'Typical agency', 'In-house hire'],
      rows: [['Who does the thinking', 'The person you speak to', 'Often split between sales and delivery', 'Your hire, on their own'], ['Evidence of AI answers', 'Dated captures in Prezlo', 'Varies by agency', 'Needs tools bought and learned'], ['Capacity', 'One person, so I say when a job needs more', 'Large teams', 'One person']],
      note: 'An agency fits better when you need a large team producing across many channels at once.',
    },
    next: { heading: 'Tell me what you need', text: 'Send your website and your main service. I will say whether I am the right fit and what the first step would be.' },
  },
};

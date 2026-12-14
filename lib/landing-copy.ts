export interface HeroDifferentiator {
  lead: string;
  detail: string;
}

export interface PainMathItem {
  hours: string;
  task: string;
}

export interface PracticalTopicCopy {
  index: string;
  category: string;
  title: string;
  description: string;
}

export interface BottleneckQuestion {
  stepNumber: string;
  question: string;
  guidance: string;
}

export interface WorkedExampleEntry {
  label: string;
  value: string;
}

export interface MembershipStepCopy {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItemCopy {
  question: string;
  answer: string;
}

export const SEO_COPY = {
  pageTitle: 'AI for Rockford & Stateline Business Owners | Clockout',
  metaDescription:
    'Free online AI community for Rockford, Roscoe, Beloit & Stateline local and service business owners. Fix missed calls, quotes & admin bottlenecks with Clockout.',
  ogTitle: 'AI for Rockford & Stateline Business Owners | Free Community',
  ogDescription:
    'A free, pitch-free online community for Rockford, Roscoe, Beloit, and Stateline local business owners learning practical AI for everyday operations.',
} as const;

export const HEADER_COPY = {
  navLinks: [
    { label: 'Where AI pays off', href: '#topics' },
    { label: '2-minute check', href: '#inside' },
    { label: 'Who fits', href: '#who-its-for' },
    { label: 'Straight answers', href: '#faq' },
  ],
  ctaLabel: 'Join free',
} as const;

export const HERO_COPY = {
  kickerHighlight: 'Free online AI community',
  kickerRegion: 'Rockford, Roscoe, Beloit & the Stateline',
  headline:
    'Practical AI for local business owners: fix missed calls and 9 PM paperwork.',
  subheadline:
    'Clockout Community is a free online AI education community for local and service business owners across Rockford, Roscoe, Beloit, and the Stateline. Skip tech-marketer hype: tighten missed calls, stalled quotes, and messy weekly workflows first, then use simple AI tools to handle the repetitive typing.',
  primaryCtaLabel: 'Join the community free',
  secondaryAnchorLabel: 'Try the 2-minute bottleneck check',
  frictionReducer:
    '$0 membership · Zero sales pitches · Quick free signup on Whop',
  differentiators: [
    {
      lead: 'Fix the process before touching software.',
      detail:
        'Automating a messy habit just makes a faster mess. We tighten the workflow on paper first so your fix actually sticks when the schedule gets busy.',
    },
    {
      lead: 'Plain English, zero tech background.',
      detail:
        'If you can send a text or record a voice memo on your phone, you have every technical skill required. Many everyday wins run on free AI tools you can test in minutes.',
    },
    {
      lead: 'Real Stateline operators, not internet gurus.',
      detail:
        'Compare notes with local and service business owners across Rockford, Roscoe, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, and Winnebago County.',
    },
  ] satisfies readonly HeroDifferentiator[],
} as const;

export const FOUNDER_COPY = {
  greeting: "Hey, I'm Donovin Sims",
  roleLine: 'Founder of Clockout · Roscoe, Illinois',
  story:
    "Before starting Clockout here in Roscoe, I worked in product and operations at Uber and digital product at Walgreens. When AI took off, I watched local business owners get buried under flashy software demos that wouldn't survive five minutes in a real shop or service crew. I started this free community to share what actually works on Monday morning.",
  operatingRule: 'Find the bottleneck. Fix the process. Automate the rest.',
  regionalNote:
    'Open to independent owners across Roscoe, Rockford, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, Winnebago County, and the greater Stateline area.',
} as const;

export const TOPICS_COPY = {
  heading: 'Where practical AI saves local business owners time every week.',
  intro:
    "Most independent owners don't fall behind because of the craft or the crew. They fall behind on unpaid admin squeezed into the margins of the day. Here is an illustrative look at how a busy week adds up:",
  painEquationItems: [
    { hours: '~2 hrs', task: 'returning missed calls & texts' },
    { hours: '~3 hrs', task: 'chasing open service estimates' },
    { hours: '~4 hrs', task: 'typing quotes & emails after dinner' },
  ] satisfies readonly PainMathItem[],
  painTotal: '9+ hours of typical weekly admin drag',
  painConsequence:
    "Worse, a missed call while you're on a job can send a homeowner straight to the next listing on Google. Here are six practical AI and workflow fixes local service owners start with first:",
  items: [
    {
      index: '01',
      category: 'Lead speed',
      title: 'Reply to missed calls before they call your competitor',
      description:
        "When you're on a ladder, under a hood, or with a customer, calls hit voicemail. Set up plain-English instant text-backs and intake replies that capture job details right away while you finish your work.",
    },
    {
      index: '02',
      category: 'Stalled revenue',
      title: 'Turn quiet estimates into booked jobs without nagging',
      description:
        "You spend an hour pricing a residential or commercial job, hit send, and get buried by Thursday's schedule. Build a simple 3-day and 7-day check-in routine with AI-drafted follow-ups that move open quotes forward.",
    },
    {
      index: '03',
      category: 'Nights & weekends',
      title: 'Turn quick truck voice notes into clean paperwork',
      description:
        'Stop sitting at the kitchen table late at night typing job summaries, scopes of work, and routine emails. Dictate rough notes between stops and turn them into clean, ready-to-review drafts before you pull into your driveway.',
    },
    {
      index: '04',
      category: 'Repeat questions',
      title: 'Stop re-typing the same customer answers every week',
      description:
        'Pricing ranges, service areas, prep steps, and scheduling windows eat up hours. Build a plain-English reply playbook so you or your office can send accurate, friendly answers in moments instead of rewriting from scratch.',
    },
    {
      index: '05',
      category: 'Crew & office handoffs',
      title: 'Get critical steps out of your head and onto paper',
      description:
        "If a job stalls whenever you aren't personally watching it, software won't save it yet. Spot the dropped handoff, cut extra steps, and build simple checklists your team actually follows during peak season.",
    },
    {
      index: '06',
      category: 'Honest tool filter',
      title: "Skip pricey monthly AI subscriptions you don't need",
      description:
        'Fair warning: many AI tools pitched to small businesses are overpriced wrappers around standard models. Learn when a free AI account handles most everyday admin work, and when a simple non-AI tweak beats buying software altogether.',
    },
  ] satisfies readonly PracticalTopicCopy[],
  closingLoop:
    "You don't need all six at once. Trying to overhaul everything in one weekend is a common reason busy owners quit. Pick one bottleneck below and run it through the 2-minute filter.",
} as const;

export const ONBOARDING_COPY = {
  heading: 'Spot your highest-payoff AI fix in two minutes.',
  intro:
    "Before you join, run one annoying weekly chore through this three-question filter. It's the exact diagnostic we use inside Clockout before touching a single AI prompt.",
  worksheetTitle: 'The 3-Question Bottleneck Filter',
  worksheetSubtitle:
    'Run one task from this past week through these three questions.',
  worksheetMeta: '2-minute self-check · No email gate',
  questions: [
    {
      stepNumber: '1',
      question:
        'What task steals your evenings or slips through the cracks every week?',
      guidance:
        'Pick one repeat chore you dread: chasing sent quotes, typing job notes after hours, answering the same scheduling questions, or sorting invoices.',
    },
    {
      stepNumber: '2',
      question: 'Where exactly does that task stall out?',
      guidance:
        'Pinpoint the friction. Are you digging through old text threads for numbers, staring at a blank screen rewriting emails, or relying on memory at the end of a long day?',
    },
    {
      stepNumber: '3',
      question: 'What would a lighter, repeatable routine look like this Friday?',
      guidance:
        'Keep the target concrete: every 3-day-old estimate gets a helpful check-in before noon, or truck voice notes become a clean customer recap before you head home.',
    },
  ] satisfies readonly BottleneckQuestion[],
  workedExampleTitle:
    'Illustrative walkthrough: Following up on residential service quotes',
  workedExample: [
    {
      label: '1. The weekly bleed',
      value:
        'Sending a handful of repair estimates each week, getting slammed on jobs, and forgetting to check in until the homeowner already hired somebody else.',
    },
    {
      label: '2. Where it stalled',
      value:
        'Scrolling back through text threads on Friday afternoon and rewriting "just checking in" messages from scratch.',
    },
    {
      label: '3. The simple fix',
      value:
        'A short Tuesday and Friday calendar block paired with a plain-English AI prompt that drafts a friendly follow-up from your quote notes in seconds.',
    },
  ] satisfies readonly WorkedExampleEntry[],
  workedExampleTakeaway:
    'Notice the order: spot the leak first, set the simple habit second, then let AI handle the repetitive typing. Even recovering one or two quiet estimates can make that routine worth keeping.',
  timelineHeading: 'What happens the minute you join',
  timelineIntro:
    'Built for owners running between jobs, quotes, and family schedules. Zero fluff.',
  steps: [
    {
      stepNumber: '1',
      title: 'Claim your free login on Whop',
      description:
        'Click the button to open Clockout Local Business Owners on Whop and create your free account in about a minute. No credit card wall, no hidden trial clock.',
    },
    {
      stepNumber: '2',
      title: 'Post your #1 bottleneck (or read quietly first)',
      description:
        "Drop the weekly task you just picked to see how we'd break it down, or browse practical workflow examples with other Stateline owners at your own speed.",
    },
    {
      stepNumber: '3',
      title: 'Put one working fix in place this week',
      description:
        'Ask plain-English questions, grab a practical prompt or process checklist that fits your shop, and start taking repetitive busywork off your plate.',
    },
  ] satisfies readonly MembershipStepCopy[],
  cardHeading: 'Bring that first bottleneck inside.',
  cardBody:
    'One working workflow fix you actually use every week beats spending evenings sorting through generic AI tutorials.',
  cardReassurances: [
    '$0 membership with zero obligation to hire Clockout',
    'Drop in for a few minutes a week on your own schedule',
    'Plain-English guidance focused on practical local operations',
  ],
  cardCtaLabel: 'Claim your free spot',
  cardSubnote: 'Instant access on Whop · Leave anytime from your account',
} as const;

export const AUDIENCE_COPY = {
  heading: 'Built for Stateline service businesses and independent owners.',
  intro:
    'An online business community is only useful if the room stays clean. We keep Clockout Community focused on local and service business owners solving real operational problems.',
  fitHeading: "You'll fit right in if:",
  fitCriteria: [
    'You own or help run an established local or service business in Rockford, Roscoe, Beloit, or the Stateline.',
    "You'd rather reclaim hours of weekly admin than chase every shiny new AI app.",
    'You want plain-English AI implementation steps you can test without writing code.',
    'You value honest peer conversation with zero sales pitches landing in your inbox.',
  ],
  notFitHeading: 'This is NOT a fit if:',
  notFitCriteria: [
    'You want to pitch marketing, SEO, or agency services to other members in the DMs.',
    'You are chasing "passive income" AI side hustles instead of running a real business.',
    'You want a magic one-click software button without tightening how your daily work runs.',
  ],
  industriesHeading: 'Built around trades, shops & local services',
  industries: [
    'Contractors, HVAC, plumbing & electrical',
    'Landscaping, cleaning & exterior crews',
    'Property management & real estate teams',
    'Auto repair, fabrication & local shops',
    'Independent clinics & professional practices',
    'Owner-operated field & office teams',
  ],
  localHeading: 'Compare notes with neighbors who know our market.',
  localBody:
    "Running a business in Winnebago County or Southern Wisconsin isn't Silicon Valley. Seasonal swings, tight crews, word-of-mouth trust, and showing up on time run the show here. Talking through AI workflows with nearby owners makes it obvious what holds up in the real world.",
  localTowns:
    'Welcoming owners across Roscoe, Rockford, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, Winnebago County, and the greater Stateline region.',
  standardsHeading: 'Strict zero-solicitation house rule',
  standardsBody:
    'No cold DMs. No lead-scraping. No posting private customer records or sensitive financials. Just practical workflows, honest tool reviews, and straight answers.',
} as const;

export const FAQ_COPY = {
  heading: 'Straight answers about Clockout Community.',
  intro:
    "If you're skeptical of free online groups, good. Many turn into noisy sales funnels. Here is exactly how ours works.",
  items: [
    {
      question: "What's the catch? Why is Clockout Community free?",
      answer:
        "There is no catch, no credit card required, and no hidden trial timer. I run Clockout in Roscoe, Illinois, where businesses hire us when they want hands-on operations consulting or custom software. Hosting a genuinely useful, pitch-free AI education community for local owners is how we earn trust across Rockford, Roscoe, Beloit, and the Stateline. Most members simply use the free guidance on their own, and hiring Clockout is never required.",
    },
    {
      question: "Couldn't I just learn AI for small business from free YouTube videos?",
      answer:
        'You could, if you have spare hours to sort through generic videos made by creators who have never dispatched a truck or followed up on a service estimate. Inside Clockout Community, we skip the hype, start with the operational bottleneck eating your week, and focus strictly on what holds up in a local business.',
    },
    {
      question: "I'm not a tech person at all. Will I feel out of place?",
      answer:
        'Not at all. Every guide and workflow example is written in plain English for nontechnical business owners who are brand new to AI. If you can type an email or speak a voice note into your phone, you already have every technical skill you need.',
    },
    {
      question: 'Will this actually apply to my kind of local or service business?',
      answer:
        'Yes, if your week includes incoming phone calls, quoting jobs, scheduling, answering repeat customer questions, or catching up on evening paperwork. Those core operational bottlenecks work much the same whether you run HVAC trucks in Rockford, a cleaning crew in Roscoe, an auto shop in Loves Park, or an office in Beloit.',
    },
    {
      question: 'How much time does the community take each week?',
      answer:
        'As little as a few minutes when you have a bottleneck to solve, and zero minutes when your schedule is slammed. There are no mandatory calls or homework assignments. Drop in when you need a practical answer, grab what works, and get back to running your business.',
    },
    {
      question: 'Do I have to pay for expensive AI software?',
      answer:
        'No. Many everyday wins, like turning rough job notes into clean summaries or drafting estimate follow-ups, work well on the free versions of standard AI tools. Plenty of times, tightening a simple two-step routine fixes the bottleneck without buying new software at all.',
    },
    {
      question: 'What is Whop, and why is the community hosted there?',
      answer:
        "Whop is the online community platform that hosts our discussion threads and guides so you aren't stuck inside an ad-cluttered social feed. Clicking Join free opens Clockout Local Business Owners on Whop, where creating your free login takes about a minute.",
    },
    {
      question: 'Is it safe to share business details when asking questions?',
      answer:
        'Keep private customer names, addresses, passwords, financial statements, and confidential bids out of community posts and out of public AI tools. We show you how to describe a workflow in plain, general terms so your customer privacy and business data stay protected.',
    },
    {
      question: 'Will other members spam my inbox trying to sell me services?',
      answer:
        'No. Unsolicited sales pitches and cold DMs get removed immediately. We enforce a strict education-first rule so local owners can ask honest questions without getting pitched by marketers.',
    },
    {
      question: 'Will this stay free, or turn into a paid membership later?',
      answer:
        'Clockout may introduce an optional Pro tier down the road for owners who want deeper templates or hands-on workshops. The core community membership is free, and joining commits you to zero future charges.',
    },
  ] satisfies readonly FaqItemCopy[],
} as const;

export const FINAL_CTA_COPY = {
  heading:
    'Next Friday, the same pile of busywork will still be there. Or you can fix one piece of it this week.',
  body: 'Pick the one task that cost you an evening or a missed job this week. Bring it inside Clockout Community, grab a plain-English AI fix that fits your schedule, and compare notes with other Stateline business owners.',
  ctaLabel: 'Join the community free',
  frictionReducer:
    '$0 on Whop · Quick free setup · Zero obligation or sales pitches',
  motto: 'Find the bottleneck. Fix the process. Automate the rest.',
  signoff: 'Hosted by Donovin Sims · Clockout · Roscoe, Illinois',
} as const;

export const STICKY_MOBILE_COPY = {
  title: 'Stateline AI Community · Free',
  subtitle: 'Quick signup on Whop · Zero pitches',
  ctaLabel: 'Join free',
} as const;

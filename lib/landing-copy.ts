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
  pageTitle: 'AI for Rockford & Stateline Business Owners | Free Community by Clockout',
  metaDescription:
    'Stop losing evenings to paperwork and jobs to missed calls. Join Donovin Sims and fellow Rockford & Stateline business owners learning practical AI for free.',
  ogTitle: 'Fix Missed Calls, Stalled Quotes & 9 PM Paperwork | Clockout',
  ogDescription:
    'A free, pitch-free community for Rockford, Roscoe, and Stateline business owners who want practical AI fixes for everyday bottlenecks.',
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
  kickerHighlight: 'Free online community',
  kickerRegion: 'Rockford, Roscoe & the Stateline',
  headline:
    'Fix missed calls, stalled quotes, and 9 PM paperwork with practical AI.',
  subheadline:
    "Most AI advice online comes from tech marketers who have never dispatched a crew, priced a job, or returned voicemails from a truck. Inside this free group, Stateline owners fix real weekly bottlenecks first, then use simple AI tools to handle the repetitive typing.",
  primaryCtaLabel: 'Join the community free',
  secondaryAnchorLabel: 'Try the 2-minute bottleneck check',
  frictionReducer:
    '$0 membership · Zero sales pitches · 60-second signup on Whop',
  differentiators: [
    {
      lead: 'Fix the process before touching software.',
      detail:
        'Automating a messy habit just makes a faster mess. We tighten the 3-step workflow on paper first so your fix actually sticks when the schedule gets crazy.',
    },
    {
      lead: 'Plain English, zero tech background.',
      detail:
        'If you can send a text or record a voice memo on your phone, you have every technical skill required. Most wins run on free tools you can test in 10 minutes.',
    },
    {
      lead: 'Real Stateline operators, not internet gurus.',
      detail:
        'Compare notes with owners across Rockford, Roscoe, Rockton, Loves Park, Beloit, and Winnebago County dealing with the same seasonal rushes and tight schedules.',
    },
  ] satisfies readonly HeroDifferentiator[],
} as const;

export const FOUNDER_COPY = {
  greeting: "Hey, I'm Donovin Sims",
  roleLine: 'Founder of Clockout · Roscoe, Illinois',
  tabletSummary:
    'Previously ran product and operations work at Uber and built digital products at Walgreens before founding Clockout here in Roscoe.',
  story:
    "Before starting Clockout here in Roscoe, I worked in product and operations at Uber and digital product at Walgreens. When AI took off, I watched local business owners get buried under flashy software demos that wouldn't survive five minutes in a real shop or service crew. I started this free community to share what actually works on Monday morning.",
  operatingRule: 'Find the bottleneck. Fix the process. Automate the rest.',
  regionalNote:
    'Open to independent owners across Roscoe, Rockford, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, and the greater Stateline area.',
} as const;

export const TOPICS_COPY = {
  heading: 'Do the math on a busy week in your business.',
  intro:
    "Here's why most owners feel permanently behind. It rarely comes from the craft or the crew. It comes from unpaid admin squeezed into the margins of your day.",
  painEquationItems: [
    { hours: '2 hrs', task: 'returning missed calls & texts' },
    { hours: '3 hrs', task: 'chasing open service estimates' },
    { hours: '4 hrs', task: 'typing quotes & emails after dinner' },
  ] satisfies readonly PainMathItem[],
  painTotal: '9+ hours lost every single week',
  painConsequence:
    "Worse, every missed call while you're on a job is a customer calling the next listing on Google. Here are the six places local owners win that time and revenue back first:",
  items: [
    {
      index: '01',
      category: 'Lead speed',
      title: 'Reply to missed calls before they call your competitor',
      description:
        "When you're on a ladder, under a hood, or with a customer, calls hit voicemail. Set up plain-English instant text-backs and intake replies that capture the job details in under 60 seconds while you finish your work.",
    },
    {
      index: '02',
      category: 'Stalled revenue',
      title: 'Turn quiet estimates into booked jobs without nagging',
      description:
        "You spend an hour pricing a $3,500 job, hit send, and get buried by Thursday's schedule. Build a simple 3-day and 7-day check-in routine with drafted follow-ups that close open quotes sitting in limbo.",
    },
    {
      index: '03',
      category: 'Nights & weekends',
      title: 'Turn 30-second truck voice notes into clean paperwork',
      description:
        'Stop sitting at the kitchen table at 8:30 PM typing job summaries, scopes of work, and routine emails. Dictate rough notes between stops and get clean, ready-to-send drafts before you pull into your driveway.',
    },
    {
      index: '04',
      category: 'Repeat questions',
      title: 'Stop re-typing the same 12 answers every single week',
      description:
        'Pricing ranges, service areas, prep steps, and scheduling windows eat up hours. Build a simple reply playbook so you or your office can send accurate, friendly answers in two clicks instead of ten minutes.',
    },
    {
      index: '05',
      category: 'Crew & office handoffs',
      title: 'Get critical steps out of your head and onto paper',
      description:
        "If a job stalls whenever you aren't personally watching it, software won't save it yet. Spot the dropped handoff, cut extra steps, and build checklists your team actually follows during peak season.",
    },
    {
      index: '06',
      category: 'Honest tool filter',
      title: "Skip the $200/month subscriptions you don't need",
      description:
        'Fair warning: half the AI tools pitched to small businesses are overpriced wrappers. See when a free AI account handles 90% of the work, and when a simple non-AI tweak beats buying software altogether.',
    },
  ] satisfies readonly PracticalTopicCopy[],
  closingLoop:
    "You don't need all six at once. Trying to overhaul everything in one weekend is the #1 reason busy owners quit. Pick one bottleneck below and test it in the next two minutes.",
} as const;

export const ONBOARDING_COPY = {
  heading: 'Spot your highest-payoff fix in two minutes.',
  intro:
    "Before you even click join, run one annoying weekly chore through this three-question filter. It's the exact diagnostic we use inside Clockout before touching a single AI prompt.",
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
        'Pinpoint the friction. Are you digging through old text threads for numbers, staring at a blank screen rewriting emails, or relying on memory at 7 PM?',
    },
    {
      stepNumber: '3',
      question: 'What would "done in 5 minutes" look like this Friday?',
      guidance:
        'Keep the target concrete: every 3-day-old estimate gets a helpful check-in before noon, or truck voice notes become a clean customer recap before you head home.',
    },
  ] satisfies readonly BottleneckQuestion[],
  workedExampleTitle:
    'Real-world walkthrough: Following up on residential service quotes',
  workedExample: [
    {
      label: '1. The weekly bleed',
      value:
        'Sending 8 to 10 repair estimates a week, getting slammed on jobs, and forgetting to check in until the homeowner already hired somebody else.',
    },
    {
      label: '2. Where it stalled',
      value:
        'Scrolling back through text threads on Friday afternoon and rewriting "just checking in" messages from scratch.',
    },
    {
      label: '3. The 15-minute fix',
      value:
        'A Tuesday and Friday 10-minute calendar block paired with a plain-English AI prompt that drafts a friendly follow-up from the quote notes in 20 seconds.',
    },
  ] satisfies readonly WorkedExampleEntry[],
  workedExampleTakeaway:
    'Notice the order: spot the leak first, set the 10-minute habit second, then let AI handle the repetitive typing. That single fix can recover thousands in quiet estimates.',
  timelineHeading: 'What happens the minute you join',
  timelineIntro:
    'Built for owners running between jobs, quotes, and family schedules. Zero fluff.',
  steps: [
    {
      stepNumber: '1',
      title: 'Claim your free login on Whop (60 seconds)',
      description:
        "Click the button to open Clockout Local Business Owners on Whop and create your free account. No credit card wall, no hidden trial clock.",
    },
    {
      stepNumber: '2',
      title: 'Post your #1 bottleneck (or read quietly first)',
      description:
        "Drop the weekly task you just picked to see how we'd break it down, or browse real workflow examples from other Stateline owners at your own speed.",
    },
    {
      stepNumber: '3',
      title: 'Put one working fix in place this week',
      description:
        'Ask plain-English questions, grab a practical prompt or process checklist that fits your shop, and win back your first couple of hours.',
    },
  ] satisfies readonly MembershipStepCopy[],
  cardHeading: 'Bring that first bottleneck inside.',
  cardBody:
    'One working fix that saves you three hours every week beats watching 40 hours of generic YouTube tutorials.',
  cardReassurances: [
    '$0 membership with zero obligation to hire Clockout',
    'Drop in for 10 minutes a week on your own schedule',
    'Plain-English answers from people who run real operations',
  ],
  cardCtaLabel: 'Claim your free spot',
  cardSubnote: 'Instant access on Whop · Leave anytime in one click',
} as const;

export const AUDIENCE_COPY = {
  heading:
    'Built for owners with real crews, real customers, and zero spare time.',
  intro:
    'Truth is, an online business group is only worth joining if the room stays clean. We keep this community strictly focused on local operators solving real day-to-day problems.',
  fitHeading: "You'll fit right in if:",
  fitCriteria: [
    'You own or help run an established business in Rockford, Roscoe, Beloit, or the Stateline.',
    "You'd rather win back 5 hours a week on admin than chase every shiny new AI app.",
    'You want plain-English steps you can test in your own shop without writing a line of code.',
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
    "Running a business in Winnebago County or Southern Wisconsin isn't Silicon Valley. Seasonal swings, tight crews, word-of-mouth trust, and showing up on time run the show here. Talking through workflows with nearby owners makes it obvious what holds up in the real world.",
  localTowns:
    'Welcoming owners across Roscoe, Rockford, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, Janesville, and the greater Stateline region.',
  standardsHeading: 'Strict zero-solicitation house rule',
  standardsBody:
    'No cold DMs. No lead-scraping. No posting private customer records or sensitive financials. Just practical workflows, honest tool reviews, and straight answers.',
} as const;

export const FAQ_COPY = {
  heading: 'Straight answers before you join.',
  intro:
    "If you're skeptical of free online groups, good. Most of them turn into noisy sales funnels. Here is exactly how ours works.",
  items: [
    {
      question: "What's the catch? Why is this community free?",
      answer:
        "There's no catch, no credit card required, and no sneaking trial timer. I run Clockout here in Roscoe, where companies hire us when they want hands-on operations consulting or custom software built for them. Hosting a genuinely useful, pitch-free community for local owners is how we earn trust and raise the bar across the Stateline. Most members simply use the free lessons on their own, and hiring Clockout is never required.",
    },
    {
      question: "Couldn't I just learn this from free YouTube videos?",
      answer:
        'You could, if you have 15 spare hours to sort through clickbait made by creators who have never dispatched a truck or followed up on a $4,000 estimate. Here, we skip the hype, start with the bottleneck eating your week, and focus strictly on what holds up in a local business.',
    },
    {
      question: "I'm not a tech person at all. Will I feel out of place?",
      answer:
        'Not for a second. Every example is written in plain English for owners who are brand new to AI. If you can type an email or speak a voice note into your phone, you already have every technical skill you need.',
    },
    {
      question: 'Will this actually apply to my kind of business?',
      answer:
        'If your week includes incoming phone calls, quoting jobs, scheduling, answering repeat customer questions, or catching up on evening paperwork, yes. Those core bottlenecks work almost the same whether you run HVAC trucks in Rockford, a cleaning crew in Roscoe, an auto shop in Loves Park, or an office in Beloit.',
    },
    {
      question: 'How much time does this take each week?',
      answer:
        'Ten minutes when you have a bottleneck to solve, zero minutes when your schedule is slammed. There are no mandatory calls or homework assignments. Drop in when you need a practical answer, grab what works, and get back to running your business.',
    },
    {
      question: 'Do I have to pay for expensive AI software?',
      answer:
        'No. Most everyday wins, like turning rough job notes into clean summaries or drafting 3-day quote follow-ups, run fine on the free versions of standard AI tools. And plenty of times, tightening a two-step routine fixes the bottleneck without adding software at all.',
    },
    {
      question: 'What is Whop, and why is the community hosted there?',
      answer:
        "Whop is the clean online membership platform that hosts our discussion threads and guides so you aren't stuck inside an ad-cluttered Facebook feed. Clicking Join free opens Clockout's official Whop page, where creating your free login takes about 60 seconds.",
    },
    {
      question: 'Is it safe to share business details when asking questions?',
      answer:
        'Keep private customer names, addresses, passwords, financial statements, and confidential bids out of community posts and out of public AI tools. We show you how to describe the workflow in plain, general terms so your customer privacy and business data stay protected.',
    },
    {
      question: 'Will other members spam my inbox trying to sell me services?',
      answer:
        'No. Unsolicited sales pitches and cold DMs get removed immediately. We enforce a strict education-first rule so owners can ask honest questions without getting hunted by marketers.',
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
  body: 'Pick the one task that cost you an evening or a missed job this week. Bring it inside, grab a plain-English fix that fits your schedule, and compare notes with other Stateline business owners.',
  ctaLabel: 'Join the community free',
  frictionReducer:
    '$0 on Whop · 60-second setup · Zero obligation or sales pitches',
  motto: 'Find the bottleneck. Fix the process. Automate the rest.',
  signoff: 'Hosted by Donovin Sims · Clockout · Roscoe, Illinois',
} as const;

export const STICKY_MOBILE_COPY = {
  title: 'Stateline AI Community · Free',
  subtitle: '60-sec signup on Whop · Zero pitches',
  ctaLabel: 'Join free',
} as const;

import type {
  AssessmentProblemId,
  OperationalTopicId,
} from './bottleneck-assessment';

export interface HeroDifferentiator {
  lead: string;
  detail: string;
}

export interface HeroWorkflowStage {
  step: string;
  meta: string;
  content: string;
}

export interface PracticalTopicCopy {
  index: OperationalTopicId;
  problemId: AssessmentProblemId;
  category: string;
  title: string;
  description: string;
  actionLabel: string;
}

export interface IllustrativeResourcePreview {
  index: string;
  typeLabel: string;
  badge: string;
  title: string;
  excerpt: string;
}

export interface MembershipStepCopy {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItemCopy {
  id: string;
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
    { label: 'Problems', href: '#topics' },
    { label: '2-min check', href: '#inside' },
    { label: 'Inside', href: '#membership' },
    { label: 'Who fits', href: '#who-its-for' },
    { label: 'FAQ', href: '#faq' },
  ],
  mobileJumpLabel: 'Jump to section',
  ctaLabel: 'Join free',
} as const;

export const HERO_COPY = {
  kickerHighlight: 'Free online AI community',
  kickerRegion: 'Rockford, Roscoe, Beloit & the Stateline',
  headline:
    'Practical AI for local business owners: fix missed calls, quiet quotes, and 9 PM paperwork.',
  subheadline:
    'AI for Stateline Business Owners is a free online community from Clockout for local and service businesses in Rockford, Roscoe, Beloit, and the Stateline. Tighten missed calls, quotes, and admin workflows first, then use plain-English AI for repetitive typing.',
  primaryCtaLabel: 'Join the community free',
  secondaryAnchorLabel: 'Find your first workflow',
  frictionReducer: '$0 free membership on Whop · Zero sales pitches',
  founderSignal: {
    line: 'Hosted by Donovin Sims · Clockout · Roscoe, IL',
    linkLabel: 'Meet the host',
    href: '#who-its-for',
  },
  workflowDemo: {
    badge: 'Illustrative workflow example',
    title: '30-second truck voice note to ready-to-send recap',
    stages: [
      {
        step: '01. Raw input',
        meta: 'Phone voice memo',
        content:
          '"Elm St water heater check. Tank solid, shutoff valve dripping. Quoted $385 to swap valve and flush Tuesday 8:30."',
      },
      {
        step: '02. Process fix',
        meta: 'Repeatable habit',
        content:
          'Speak four facts before driving: found, did, price quoted, next slot.',
      },
      {
        step: '03. AI-assisted draft',
        meta: 'Plain-English prompt',
        content:
          '"Thanks for having us out. Your tank looks solid, though the shutoff valve has a slow drip. We can replace it and flush the tank Tuesday at 8:30 AM for $385. Hold that spot?"',
      },
    ] satisfies readonly HeroWorkflowStage[],
    reviewNote: 'Owner reviews before sending · No private data in public prompts',
  },
  differentiators: [
    {
      lead: 'Process before software.',
      detail: 'Fix the step on paper first so you never automate a mess.',
    },
    {
      lead: 'Plain English, zero coding.',
      detail: 'If you can send a text or voice memo, you have every skill needed.',
    },
    {
      lead: 'Built for Stateline shops.',
      detail: 'Practical workflows for crews, trades, and offices, not tech hype.',
    },
  ] satisfies readonly HeroDifferentiator[],
} as const;

export const TOPICS_COPY = {
  eyebrow: '01 · Common operational leaks',
  heading: 'Six weekly headaches local owners fix first.',
  intro:
    'Independent owners rarely fall behind on the craft. They fall behind on unpaid admin between jobs. Pick one bottleneck to check:',
  items: [
    {
      index: '01',
      problemId: 'missed_calls',
      category: 'Lead speed',
      title: "Missed calls while you're on a job",
      description:
        'Calls hit voicemail while you work. Pair a steady callback window with plain-English text replies that capture job details.',
      actionLabel: 'Check bottleneck',
    },
    {
      index: '02',
      problemId: 'quiet_estimates',
      category: 'Open quotes',
      title: 'Sent estimates going quiet',
      description:
        'Quotes stall when the schedule gets slammed. Set a 3-day and 7-day check-in habit with AI-drafted follow-up notes.',
      actionLabel: 'Check bottleneck',
    },
    {
      index: '03',
      problemId: 'evening_paperwork',
      category: 'After-hours admin',
      title: 'Typing job notes and emails at 9 PM',
      description:
        'Dictate a 30-second voice note between stops and let AI format clean customer recaps for you to review.',
      actionLabel: 'Check bottleneck',
    },
    {
      index: '04',
      problemId: 'repeat_questions',
      category: 'Customer replies',
      title: 'Re-typing the same customer answers',
      description:
        'Turn your real pricing ranges, prep steps, and service windows into a one-page playbook AI tailors in seconds.',
      actionLabel: 'Check bottleneck',
    },
    {
      index: '05',
      problemId: 'team_handoffs',
      category: 'Crew handoffs',
      title: 'Details dropping between field and office',
      description:
        'Software cannot rescue an unclear handoff. Write a five-line checklist your team follows first, then speed up the notes.',
      actionLabel: 'Check bottleneck',
    },
    {
      index: '06',
      problemId: 'tool_overload',
      category: 'Tool filter',
      title: "Pitched pricey AI tools you don't need",
      description:
        'Many small-business AI apps are overpriced wrappers. See what free tools already handle and when a paper checklist wins.',
      actionLabel: 'Check bottleneck',
    },
  ] satisfies readonly PracticalTopicCopy[],
} as const;

export const ASSESSMENT_COPY = {
  eyebrow: '02 · Interactive field check',
  heading: 'Find your first AI workflow in two minutes.',
  intro:
    'Answer three quick questions for a practical process fix and safe first AI step right here, with no email gate.',
  meta: 'Ungated · Runs in browser',
  step1Legend: 'Step 1 of 3: Which bottleneck drains your week most?',
  step2Legend: 'Step 2 of 3: How often does this show up?',
  step3Legend: 'Step 3 of 3: Do you have a consistent routine for it now?',
  backLabel: 'Back',
  resetLabel: 'Start over',
  resultEyebrow: 'Your starting field plan',
  processHeading: '1. Fix the process first',
  aiHeading: '2. Where AI helps next',
  todayHeading: '3. First step today',
  communityHeading: 'Bring this workflow inside',
  staticFallbackTitle: 'Clockout 3-step field rule',
  staticFallbackSummary:
    '1. Name one weekly admin leak. 2. Set a two-step habit on paper. 3. Use plain-English AI only for repetitive drafting, and review every message yourself.',
} as const;

export const MEMBERSHIP_COPY = {
  eyebrow: '03 · Inside the free community',
  heading: 'What you actually get when you join.',
  intro:
    'Inside Clockout Local Business Owners, discussions and guides focus strictly on everyday shop, crew, and office workflows:',
  previews: [
    {
      index: '01',
      typeLabel: 'Checklist',
      badge: 'Illustrative example',
      title: 'Tue / Fri open-estimate check-in',
      excerpt:
        '15 min Tue & Fri: quotes older than 3 days get one helpful scope question; Day 7 confirms whether to hold schedule space.',
    },
    {
      index: '02',
      typeLabel: 'Prompt card',
      badge: 'Illustrative example',
      title: 'Rough job notes to customer text',
      excerpt:
        '"Turn these rough job notes into a 4-sentence customer text. Keep the price exact, skip sales fluff, and offer Tuesday morning."',
    },
    {
      index: '03',
      typeLabel: 'Tool rule',
      badge: 'Illustrative example',
      title: '2-week test before buying software',
      excerpt:
        'Run the habit on paper and test drafting in a free AI chat for two weeks before paying for any monthly AI add-on.',
    },
  ] satisfies readonly IllustrativeResourcePreview[],
  onboardingHeading: 'How joining on Whop works',
  onboardingDestinationNote:
    'Official Whop listing: Clockout Local Business Owners',
  steps: [
    {
      stepNumber: '1',
      title: 'Open Clockout Local Business Owners on Whop',
      description:
        'Click any join button to open our Whop page, select Join for free, and sign in or create a free Whop account.',
    },
    {
      stepNumber: '2',
      title: 'Post one bottleneck (or read quietly)',
      description:
        'Share the chore you checked above for plain-English feedback, or browse quietly between jobs with zero mandatory calls.',
    },
    {
      stepNumber: '3',
      title: 'Put one repeatable fix to work',
      description:
        'Test one checklist or prompt in your week and compare notes with Stateline peers.',
    },
  ] satisfies readonly MembershipStepCopy[],
  ctaCardHeading: 'Join free on Whop.',
  ctaCardBody:
    '$0 membership, separate from Clockout consulting, with zero obligation.',
  ctaLabel: 'Join free on Whop',
  ctaSubnote: 'Clockout Local Business Owners · Leave anytime',
} as const;

export const FOUNDER_COPY = {
  greeting: "Hey, I'm Donovin Sims",
  roleLine: 'Founder of Clockout · Roscoe, Illinois',
  story:
    "Before starting Clockout here in Roscoe, I worked in product and operations at Uber and digital product at Walgreens. When AI took off, I watched local owners get pitched flashy software demos that wouldn't survive five minutes on a real job schedule. I started this free community so Stateline owners have an honest, pitch-free room to share what actually works.",
  operatingRule: 'Find the bottleneck. Fix the process. Automate the rest.',
} as const;

export const AUDIENCE_COPY = {
  eyebrow: '04 · Local trust & room standards',
  heading: 'Built for independent Stateline operators.',
  intro: 'Useful because the room stays practical, local, and pitch-free.',
  fitHeading: "You'll fit right in if:",
  fitCriteria: [
    'You own or help run a local or service business in the Stateline area.',
    'Your week includes calls, quotes, scheduling, crew handoffs, or evening admin.',
    'You want plain-English AI steps you can use without writing code.',
    'You want honest peer conversation without marketers pitching your inbox.',
  ],
  notFitHeading: 'Probably not a fit if:',
  notFitCriteria: [
    'You join business groups to pitch marketing, SEO, or agency services in DMs.',
    'You are chasing "passive income" AI side hustles instead of running a business.',
    'You want a one-click software miracle without tightening daily habits.',
  ],
  localTowns:
    'Welcoming trades, service crews, shops, clinics, and independent offices across Roscoe, Rockford, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, and Winnebago County.',
  standardsHeading: 'Posted house rule: zero solicitation',
  standardsBody:
    'Our posted rule prohibits cold DMs, lead scraping, and sales pitches, and reminds members never to post private customer records or financials.',
} as const;

export const FAQ_COPY = {
  eyebrow: '05 · Straight answers',
  heading: 'Questions owners ask before joining.',
  intro: 'Skeptical of free online groups? Good. Here is how ours works.',
  showMoreLabel: 'Show all 10 questions (5 more)',
  showLessLabel: 'Show fewer questions',
  items: [
    {
      id: 'faq-free-catch',
      question: "What's the catch? Why is Clockout Community free?",
      answer:
        'Free membership is $0 with no hidden trial timer. I run Clockout in Roscoe, Illinois, where businesses hire us when they want hands-on operations consulting or custom software. Hosting a useful, pitch-free AI education community is how we earn trust across the Stateline. Most members simply use the free guidance on their own, and hiring Clockout is never required.',
    },
    {
      id: 'faq-business-fit',
      question: 'Will this actually apply to my kind of local or service business?',
      answer:
        'Yes, if your week includes incoming calls, quoting jobs, scheduling, answering repeat customer questions, or catching up on evening paperwork. Those operational bottlenecks look very similar whether you run HVAC trucks in Rockford, a crew in Roscoe, an auto shop in Loves Park, or a local office in Beloit.',
    },
    {
      id: 'faq-nontechnical',
      question: "I'm not a tech person at all. Will I feel out of place?",
      answer:
        'Not at all. Every example is written in plain English for nontechnical owners who are new to AI. If you can send a text message or record a voice note on your phone, you already have every technical skill required.',
    },
    {
      id: 'faq-whop-signup',
      question: 'What is Whop, and what happens when I click Join?',
      answer:
        'Whop is the online community platform hosting our discussions and workflow guides outside ad-cluttered social feeds. Clicking any join button opens Clockout Local Business Owners on Whop, where you select Join for free and sign in or create your free Whop account.',
    },
    {
      id: 'faq-no-solicitation',
      question: 'Will other members spam my inbox trying to sell me services?',
      answer:
        'Unsolicited sales pitches, lead scraping, and cold DMs violate our posted house rules and are removed when spotted or reported. We keep the community education-first so local owners can ask honest operational questions.',
    },
    {
      id: 'faq-time',
      question: 'How much time does the community take each week?',
      answer:
        'A few minutes when you have a bottleneck to solve, and zero minutes when your schedule is slammed. There are no mandatory calls or homework assignments. Drop in on your own schedule and get back to work.',
    },
    {
      id: 'faq-software-cost',
      question: 'Do I have to pay for expensive AI software?',
      answer:
        'No. Many everyday wins, like turning rough job notes into clean recaps or drafting estimate check-ins, run on free versions of standard AI tools. Often, tightening a simple two-step checklist solves the issue without new software at all.',
    },
    {
      id: 'faq-why-not-youtube',
      question: "Couldn't I just learn AI for small business from YouTube?",
      answer:
        'You could, if you have spare evenings to sort through generic hype videos made by creators who have never dispatched a crew or followed up on a local estimate. Here we start with the operational bottleneck eating your week and focus on what holds up in a real shop.',
    },
    {
      id: 'faq-data-privacy',
      question: 'Is it safe to share business details when asking questions?',
      answer:
        'Keep private customer names, street addresses, passwords, financial statements, and confidential bids out of community posts and out of public AI tools. We show you how to describe workflows in general terms so customer privacy stays protected.',
    },
    {
      id: 'faq-stay-free',
      question: 'Will this stay free, or turn into a paid membership later?',
      answer:
        'Clockout plans to explore an optional Pro tier in the future for owners who want deeper templates or workshops, though it is neither launched nor priced. Core community membership is free, and joining commits you to zero future charges.',
    },
  ] satisfies readonly FaqItemCopy[],
} as const;

export const FINAL_CTA_COPY = {
  heading: 'Fix one weekly bottleneck instead of carrying it into next Friday.',
  body: 'Bring one admin headache inside Clockout Local Business Owners, test a plain-English fix, and compare notes with Stateline peers.',
  ctaLabel: 'Join the community free',
  frictionReducer: '$0 free membership on Whop · Zero obligation or pitches',
  motto: 'Find the bottleneck. Fix the process. Automate the rest.',
  signoff: 'Hosted by Donovin Sims · Clockout · Roscoe, Illinois',
} as const;

export const FOOTER_COPY = {
  description:
    'Free online AI education community by Clockout in Roscoe, IL, for Rockford, Beloit, and Stateline local business owners.',
  parentLinkLabel: 'Clockout (clockout.us)',
  privacyLinkLabel: 'Privacy Policy',
} as const;

export const STICKY_MOBILE_COPY = {
  title: 'AI for Stateline Owners · Free',
  subtitle: '$0 on Whop · Zero pitches',
  ctaLabel: 'Join free',
} as const;

import type {
  AssessmentProblemId,
  OperationalTopicId,
} from './bottleneck-assessment';

export interface HeroDifferentiator {
  lead: string;
  detail: string;
}

export interface HeroWorkflowProcessField {
  label: string;
  value: string;
}

export interface PracticalTopicCopy {
  index: OperationalTopicId;
  problemId: AssessmentProblemId;
  category: string;
  title: string;
  description: string;
  actionLabel: string;
}

export interface ChecklistPreviewItem {
  checked: boolean;
  text: string;
}

export interface DecisionCriterionItem {
  label: string;
  detail: string;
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
    { label: 'Workflow check', href: '#inside' },
    { label: "What's inside", href: '#membership' },
    { label: "Who it's for", href: '#who-its-for' },
    { label: 'FAQ', href: '#faq' },
  ],
  ctaLabel: 'Join free',
} as const;

export const HERO_COPY = {
  eyebrow: 'Free AI community for Stateline business owners',
  headline: 'Run your business. Let AI help with the busywork.',
  subheadline:
    'Inside AI for Stateline Business Owners, local operators in Rockford, Roscoe, and Beloit learn practical workflows for customer follow-ups, quotes, and daily paperwork. Tighten the process first, with no technical background required.',
  primaryCtaLabel: 'Join the community free',
  secondaryAnchorLabel: 'Find your first workflow',
  frictionReducer: '$0 free membership on Whop · No-solicitation house rules',
  founderSignal: {
    line: 'Hosted by Donovin Sims · Clockout · Roscoe, IL',
    linkLabel: 'Meet the host',
    href: '#who-its-for',
  },
  workflowDemo: {
    badge: 'Illustrative workflow example',
    title: 'From rough voice note to customer follow-up',
    rawStage: {
      step: '1. Raw input',
      meta: '0:14 voice note',
      transcript:
        '"Water heater check. Shutoff valve dripping. Quoted $385 to replace and flush Tuesday at 8:30."',
    },
    processStage: {
      step: '2. Process fix',
      meta: 'Capture 4 facts first',
      fields: [
        { label: 'What you found', value: 'Dripping shutoff valve' },
        { label: 'What you did', value: 'Inspected water heater' },
        { label: 'Price quoted', value: '$385 replace + flush' },
        { label: 'Next step', value: 'Tue · 8:30 AM' },
      ] satisfies readonly HeroWorkflowProcessField[],
    },
    outputStage: {
      step: '3. AI-assisted draft',
      meta: 'Customer text draft',
      statusLabel: 'Ready for owner review',
      draft:
        '"Thanks for having us out. We inspected your water heater and found a slow drip in the shutoff valve. We can replace it and flush the tank Tuesday at 8:30 AM for $385. Would that work?"',
    },
    reviewNote:
      'Illustrative example · Owner reviews before sending · No private data in public AI tools',
  },
  differentiators: [
    {
      lead: 'Process before software.',
      detail: 'Fix the step on paper first so you do not automate a messy routine.',
    },
    {
      lead: 'Plain English, no coding.',
      detail:
        "If you're comfortable sending a text or recording a voice note, you have a good starting point.",
    },
    {
      lead: 'Built for local operators.',
      detail:
        'Practical workflows for service crews, shops, clinics, and local offices across the Stateline.',
    },
  ] satisfies readonly HeroDifferentiator[],
} as const;

export const TOPICS_COPY = {
  heading: 'Six weekly bottlenecks local owners fix first.',
  intro:
    'Most owners fall behind on unpaid admin between customers, not the craft itself. Pick one bottleneck to check:',
  items: [
    {
      index: '01',
      problemId: 'missed_calls',
      category: 'Lead response',
      title: "Missed calls while you're with a customer",
      description:
        'Calls hit voicemail while you work. Pair a steady callback window with plain-English text replies that capture basic intake details.',
      actionLabel: 'Check workflow',
    },
    {
      index: '02',
      problemId: 'quiet_estimates',
      category: 'Open quotes',
      title: 'Sent estimates and proposals going quiet',
      description:
        'Quotes stall when the week gets busy. Set a 3-day and 7-day check-in habit with AI-drafted follow-up notes.',
      actionLabel: 'Check workflow',
    },
    {
      index: '03',
      problemId: 'evening_paperwork',
      category: 'After-hours admin',
      title: 'Catching up on notes and emails at 9 PM',
      description:
        'Record a quick voice note between appointments or stops and let AI format clean customer recaps for your review.',
      actionLabel: 'Check workflow',
    },
    {
      index: '04',
      problemId: 'repeat_questions',
      category: 'Customer replies',
      title: 'Re-typing the same customer answers',
      description:
        'Turn your real pricing ranges, prep steps, and hours into a one-page answer sheet AI adapts in seconds.',
      actionLabel: 'Check workflow',
    },
    {
      index: '05',
      problemId: 'team_handoffs',
      category: 'Team handoffs',
      title: 'Details dropping between field, shop, and office',
      description:
        'Software cannot rescue an unclear handoff. Write a five-line checklist your team follows first, then speed up the notes.',
      actionLabel: 'Check workflow',
    },
    {
      index: '06',
      problemId: 'tool_overload',
      category: 'Tool filter',
      title: 'Sorting through pitched AI software',
      description:
        'Before paying for another AI tool, check whether a simpler workflow or a tool you already use can solve the problem.',
      actionLabel: 'Check workflow',
    },
  ] satisfies readonly PracticalTopicCopy[],
} as const;

export const ASSESSMENT_COPY = {
  heading: 'Find your first practical AI workflow.',
  intro:
    'Answer three quick questions for a process habit and starting AI step right here, with no email gate.',
  meta: 'Ungated · Runs in browser',
  step1Legend: 'Step 1 of 3: Which bottleneck interrupts your week most?',
  step2Legend: 'Step 2 of 3: How often does this show up?',
  step3Legend: 'Step 3 of 3: Do you have a consistent routine for it now?',
  backLabel: 'Back',
  resetLabel: 'Start over',
  resultEyebrow: 'Starting field plan',
  processHeading: '1. Fix the process first',
  aiHeading: '2. Where AI helps next',
  todayHeading: '3. First step to try',
  communityHeading: 'Work through it inside',
  noscriptHeading: 'JavaScript is off: use this 3-step field check directly',
  noscriptIntro:
    'The interactive question selector below uses browser JavaScript to switch steps. You can run the same Clockout check right now:',
  noscriptSteps: [
    'Pick one recurring admin bottleneck from the six topics above rather than trying to fix everything at once.',
    'Write down when the task happens and the three or four facts you need every time before opening any software.',
    'Use plain-English AI only for repetitive drafting, omit private customer details in public tools, and review every draft yourself.',
  ] as const,
} as const;

export const MEMBERSHIP_COPY = {
  heading: 'Practical AI guidance you can put to work.',
  intro:
    'Examples help once. Joining Clockout Local Business Owners gives you a place to ask about your own workflow, reuse prompts and checklists, and compare what holds up locally.',
  checklistArtifact: {
    typeLabel: 'Process checklist',
    badge: 'Illustrative example',
    title: 'Tuesday / Friday open-quote check-in',
    items: [
      {
        checked: true,
        text: 'Log sent quotes in one list: customer, date sent, and next check-in.',
      },
      {
        checked: true,
        text: 'Day 3 (15-min block): send one helpful scope question, not "just checking in."',
      },
      {
        checked: true,
        text: 'Day 7: confirm whether to hold schedule space or close the open file.',
      },
      {
        checked: false,
        text: 'Draft two-sentence check-ins from anonymized notes, then review before sending.',
      },
    ] satisfies readonly ChecklistPreviewItem[],
    memberNote:
      'Inside: share an anonymized quote scenario for plain-English feedback.',
  },
  promptArtifact: {
    typeLabel: 'Reusable prompt',
    badge: 'Illustrative example',
    title: 'Rough notes to customer follow-up text',
    promptText:
      '"Turn these anonymized notes into a 4-sentence customer text. Keep the price and appointment window exact, skip sales filler, and end with one scheduling question."',
    privacyHint:
      'Omit customer names, phone numbers, and street addresses in public AI tools.',
  },
  decisionArtifact: {
    typeLabel: 'Tool evaluation guide',
    badge: 'Illustrative example',
    title: 'Two-week filter before paying for AI software',
    criteria: [
      {
        label: 'Specific bottleneck',
        detail: 'Matches one weekly task and owner, not a general demo.',
      },
      {
        label: 'Two-week manual test',
        detail: 'Run on paper and in an existing tool before subscribing.',
      },
      {
        label: 'Privacy & control',
        detail: 'Verify data terms before uploading business or customer records.',
      },
    ] satisfies readonly DecisionCriterionItem[],
  },
  onboardingHeading: 'How joining on Whop works',
  onboardingDestinationNote:
    'Official Whop listing: Clockout Local Business Owners',
  steps: [
    {
      stepNumber: '1',
      title: 'Open Clockout Local Business Owners on Whop',
      description:
        'Click Join to open our official Whop listing and select Join for free.',
    },
    {
      stepNumber: '2',
      title: 'Complete Whop account access',
      description:
        'Whop handles sign-in or free account onboarding so you can enter the community.',
    },
    {
      stepNumber: '3',
      title: 'Start with one real workflow',
      description:
        'Ask about a bottleneck in your business, or browse practical examples at your own pace.',
    },
  ] satisfies readonly MembershipStepCopy[],
  ctaCardHeading: 'Join the community free.',
  ctaCardBody:
    '$0 membership for practical AI implementation. Separate from Clockout consulting, with no obligation.',
  ctaLabel: 'Join free on Whop',
  ctaSubnote: 'Clockout Local Business Owners · Leave anytime',
} as const;

export const FOUNDER_COPY = {
  greeting: "Hey, I'm Donovin Sims",
  roleLine: 'Founder of Clockout · Roscoe, Illinois',
  story:
    "Before starting Clockout here in Roscoe, I worked in product and operations at Uber and digital product at Walgreens. When AI took off, I watched local owners get pitched flashy software demos that wouldn't survive five minutes on a real business schedule. I started this free community so Stateline owners have an honest, practical room to learn what works.",
  operatingRule: 'Find the bottleneck. Fix the process. Automate the rest.',
} as const;

export const AUDIENCE_COPY = {
  heading: 'Built for independent Stateline operators.',
  intro: 'Focused on everyday operations across trades, shops, clinics, and local offices.',
  fitHeading: "You'll fit right in if:",
  fitCriteria: [
    'You own or help run an established local or service business in the Stateline area.',
    'Your week includes calls, quotes, scheduling, team handoffs, or evening paperwork.',
    'You want plain-English AI workflows you can apply without a technical background.',
    'You value practical discussion governed by a clear no-solicitation house rule.',
  ],
  notFitHeading: 'Probably not a fit if:',
  notFitCriteria: [
    'You join business groups to pitch marketing, SEO, or agency services in DMs.',
    'You are chasing "make money with AI" side hustles instead of running a business.',
    'You want a one-click software shortcut without tightening daily processes.',
  ],
  localTowns:
    'Welcoming contractors, trades, auto shops, property managers, clinics, and local offices across Roscoe, Rockford, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, and Winnebago County.',
  standardsHeading: 'Posted house rule: no solicitation',
  standardsBody:
    'Our posted rule prohibits unsolicited pitches, cold DMs, and lead scraping, and keeps private customer or financial records out of posts. Report violations to the host.',
} as const;

export const FAQ_COPY = {
  heading: 'Questions owners ask before joining.',
  intro: 'Straight answers on how the free community works.',
  showMoreLabel: 'Show all 10 questions (5 more)',
  showLessLabel: 'Show fewer questions',
  items: [
    {
      id: 'faq-free-catch',
      question: "What's the catch? Why is Clockout Community free?",
      answer:
        "Free membership is $0 with no trial timer. I run Clockout in Roscoe, Illinois, where businesses hire us when they want hands-on operations consulting or custom implementation. Hosting an educational AI community is how we share practical fundamentals across the Stateline. You're welcome to use the free guidance on your own. Hiring Clockout is never required.",
    },
    {
      id: 'faq-business-fit',
      question: 'Will this apply to my kind of local or service business?',
      answer:
        'Yes, if your week includes incoming calls, quoting work, scheduling appointments, answering repeat customer questions, or catching up on evening admin. Those operational bottlenecks look very similar whether you run service trucks in Rockford, an auto shop in Loves Park, a property office in Roscoe, or a clinic in Beloit.',
    },
    {
      id: 'faq-nontechnical',
      question: "I'm not a tech person at all. Will I feel out of place?",
      answer:
        "Not at all. Examples are written in plain English for owners who are new to AI. If you're comfortable sending a text or recording a voice note, you have a good starting point, and we walk through unfamiliar tools step by step.",
    },
    {
      id: 'faq-whop-signup',
      question: 'What is Whop, and what happens when I click Join?',
      answer:
        'Whop is the online platform that hosts our community outside ad-driven social feeds. Clicking Join opens our official listing, Clockout Local Business Owners, where you select Join for free and Whop handles account sign-in or onboarding.',
    },
    {
      id: 'faq-no-solicitation',
      question: 'How do you handle sales pitches and cold DMs?',
      answer:
        'Our posted house rules prohibit unsolicited sales pitches, lead scraping, and cold DMs. No online group can guarantee someone will never break a rule, so we set clear expectations upfront and invite members to report violations to the host.',
    },
    {
      id: 'faq-time',
      question: 'How much time does the community take each week?',
      answer:
        'Use it when you have a specific operational bottleneck to work through, and step away whenever your schedule is full. There are no mandatory calls or weekly assignments.',
    },
    {
      id: 'faq-software-cost',
      question: 'Do I have to pay for expensive AI software?',
      answer:
        'No. Several everyday workflows, like turning anonymized notes into clean recaps or drafting estimate check-ins, can be tested with free tiers of general AI tools or tools you already use. Often, tightening a simple checklist solves the problem without new software.',
    },
    {
      id: 'faq-why-not-youtube',
      question: "Couldn't I just learn AI for small business from YouTube?",
      answer:
        "There's useful AI information on YouTube. This community focuses on helping you apply it to the specific operational problems local businesses encounter, with a place to ask questions about your own workflow.",
    },
    {
      id: 'faq-data-privacy',
      question: 'Is it safe to share business details when asking questions?',
      answer:
        'Keep private customer names, street addresses, phone numbers, passwords, financial statements, and confidential bids out of community posts and out of public AI tools. Describe your workflow in general or anonymized terms so customer privacy stays protected.',
    },
    {
      id: 'faq-stay-free',
      question: 'Will this stay free, or turn into a paid membership later?',
      answer:
        'Clockout plans to explore an optional Pro tier in the future for owners who want deeper templates or structured sessions, though it is neither launched nor priced. Core community membership is free, and joining commits you to zero future charges.',
    },
  ] satisfies readonly FaqItemCopy[],
} as const;

export const FINAL_CTA_COPY = {
  heading: 'Start with one weekly bottleneck before Friday.',
  body: 'Bring one operational headache inside Clockout Local Business Owners, tighten the process, and put practical AI to work.',
  ctaLabel: 'Join the community free',
  frictionReducer: '$0 free membership on Whop · No obligation · No-solicitation rules',
  motto: 'Find the bottleneck. Fix the process. Automate the rest.',
  signoff: 'Hosted by Donovin Sims · Clockout · Roscoe, Illinois',
} as const;

export const FOOTER_COPY = {
  description:
    'Free online AI education community by Clockout in Roscoe, IL, for Rockford, Beloit, and Stateline business owners.',
  parentLinkLabel: 'Clockout (clockout.us)',
  privacyLinkLabel: 'Privacy Policy',
} as const;

export const STICKY_MOBILE_COPY = {
  title: 'AI for Stateline Owners · Free',
  subtitle: '$0 on Whop · No-solicitation rules',
  ctaLabel: 'Join free',
} as const;

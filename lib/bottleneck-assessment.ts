export type OperationalTopicId = '01' | '02' | '03' | '04' | '05' | '06';

export type AssessmentProblemId =
  | 'missed_calls'
  | 'quiet_estimates'
  | 'evening_paperwork'
  | 'repeat_questions'
  | 'team_handoffs'
  | 'tool_overload';

export type AssessmentFrequencyId =
  | 'most_days'
  | 'several_weekly'
  | 'occasionally';

export type AssessmentMaturityId =
  | 'ad_hoc'
  | 'inconsistent'
  | 'consistent_slow';

export interface AssessmentProblemOption {
  id: AssessmentProblemId;
  topicIndex: OperationalTopicId;
  shortLabel: string;
  description: string;
}

export interface AssessmentChoiceOption<T extends string> {
  id: T;
  label: string;
  helper: string;
}

export interface AssessmentInput {
  problemId: AssessmentProblemId;
  frequencyId: AssessmentFrequencyId;
  maturityId: AssessmentMaturityId;
}

export interface AssessmentRecommendation {
  problemId: AssessmentProblemId;
  problemLabel: string;
  priorityLevel: string;
  prioritySummary: string;
  processFix: string;
  aiAssist: string;
  firstStepToday: string;
  communityNextStep: string;
}

export const TOPIC_TO_PROBLEM_MAP: Readonly<
  Record<OperationalTopicId, AssessmentProblemId>
> = {
  '01': 'missed_calls',
  '02': 'quiet_estimates',
  '03': 'evening_paperwork',
  '04': 'repeat_questions',
  '05': 'team_handoffs',
  '06': 'tool_overload',
} as const;

export const ASSESSMENT_PROBLEMS: readonly AssessmentProblemOption[] = [
  {
    id: 'missed_calls',
    topicIndex: '01',
    shortLabel: 'Missed calls while on a job',
    description: 'Voicemail leads & slow callbacks',
  },
  {
    id: 'quiet_estimates',
    topicIndex: '02',
    shortLabel: 'Sent estimates going quiet',
    description: 'Open quotes without follow-up',
  },
  {
    id: 'evening_paperwork',
    topicIndex: '03',
    shortLabel: 'Job notes and emails after dinner',
    description: 'Late-night typing & recaps',
  },
  {
    id: 'repeat_questions',
    topicIndex: '04',
    shortLabel: 'Re-typing repeat customer answers',
    description: 'Pricing, prep & scheduling replies',
  },
  {
    id: 'team_handoffs',
    topicIndex: '05',
    shortLabel: 'Dropped crew or office handoffs',
    description: 'Steps stuck in your head',
  },
  {
    id: 'tool_overload',
    topicIndex: '06',
    shortLabel: 'Too many pitched AI tools',
    description: 'What to skip vs. test free',
  },
] as const;

export const ASSESSMENT_FREQUENCIES: readonly AssessmentChoiceOption<AssessmentFrequencyId>[] =
  [
    {
      id: 'most_days',
      label: 'Most days',
      helper: 'Shows up almost every workday.',
    },
    {
      id: 'several_weekly',
      label: 'Several times a week',
      helper: 'Regular friction during busy stretches.',
    },
    {
      id: 'occasionally',
      label: 'Occasionally',
      helper: 'Happens a few times a month or seasonally.',
    },
  ] as const;

export const ASSESSMENT_MATURITIES: readonly AssessmentChoiceOption<AssessmentMaturityId>[] =
  [
    {
      id: 'ad_hoc',
      label: 'No, I handle it as it happens',
      helper: 'No written steps yet. Everything runs from memory.',
    },
    {
      id: 'inconsistent',
      label: "Sometimes, but it's inconsistent",
      helper: 'We have a rough habit, but busy days knock it off track.',
    },
    {
      id: 'consistent_slow',
      label: 'Yes, but it takes too much time',
      helper: 'The steps are clear, just slow and repetitive to type out.',
    },
  ] as const;

interface ProblemPlaybook {
  label: string;
  processByMaturity: Record<AssessmentMaturityId, string>;
  aiByMaturity: Record<AssessmentMaturityId, string>;
  firstStepByMaturity: Record<AssessmentMaturityId, string>;
  communityPrompt: string;
}

const PROBLEM_PLAYBOOKS: Readonly<Record<AssessmentProblemId, ProblemPlaybook>> =
  {
    missed_calls: {
      label: 'Missed calls while on a job',
      processByMaturity: {
        ad_hoc:
          'Write down the three facts you need from every caller: name, town or address, and what broke or needs quoting. Do not buy call software before that intake question is set.',
        inconsistent:
          'Tighten your callback window into two fixed daily check-ins (midday and 4:30 PM) and use one standard missed-call text reply so leads know when they will hear back.',
        consistent_slow:
          'Keep your current intake routine, and shorten the manual back-and-forth by turning raw voicemail transcripts into a three-line callback summary.',
      },
      aiByMaturity: {
        ad_hoc:
          'Use a free AI tool once to polish a friendly, plain-English missed-call text template you can save in your phone settings.',
        inconsistent:
          'Paste rough voicemail transcripts into AI to pull out caller name, service town, urgency, and callback number in seconds.',
        consistent_slow:
          'Have AI draft a ready-to-review callback text confirming your next open estimate window from your voicemail notes.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'Save one two-sentence missed-call text reply on your phone asking for the job address and a quick photo.',
        inconsistent:
          'Put a 15-minute callback block on tomorrow’s calendar right after lunch so midday voicemails never sit until evening.',
        consistent_slow:
          'Take your last two voicemails, paste the transcripts into a free AI chat, and test a three-bullet job summary prompt.',
      },
      communityPrompt:
        'Inside the community, compare missed-call text replies and intake checklists with other local operators before paying for phone add-ons.',
    },
    quiet_estimates: {
      label: 'Sent estimates going quiet',
      processByMaturity: {
        ad_hoc:
          'Start one simple open-quotes list with three columns: customer name, date sent, and next check-in date. AI cannot rescue quotes you cannot see in one place.',
        inconsistent:
          'Set a steady 3-day and 7-day follow-up rule anchored to two short calendar blocks (Tuesday and Friday mornings) so quotes never drift past a week.',
        consistent_slow:
          'Keep your follow-up schedule as-is, and stop rewriting every check-in message from scratch when reviewing open bids.',
      },
      aiByMaturity: {
        ad_hoc:
          'Ask AI to help write two low-pressure check-in templates (Day 3 helpful question, Day 7 schedule check) that sound like you, not a pushy salesperson.',
        inconsistent:
          'Feed your rough quote notes into AI during your Tuesday/Friday block to draft personalized two-sentence check-ins in under a minute.',
        consistent_slow:
          'Batch-draft personalized follow-up notes from your open quote list, then review and send each one yourself.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'List the last three estimates you sent that have not replied yet, along with the date each one went out.',
        inconsistent:
          'Block 20 minutes this Tuesday and Friday morning specifically for checking open estimates before job work takes over.',
        consistent_slow:
          'Take one open quote from this week and test a prompt that turns your scope notes into a two-sentence check-in.',
      },
      communityPrompt:
        'Bring an anonymized open-quote scenario inside the community to sharpen follow-up wording that gets replies without nagging.',
    },
    evening_paperwork: {
      label: 'Job notes and emails after dinner',
      processByMaturity: {
        ad_hoc:
          'Replace end-of-night memory recall with a 30-second voice memo recorded in the truck right after finishing a stop: what you saw, what you did, and next steps.',
        inconsistent:
          'Use a repeatable four-part voice-note order after every job (work completed, parts or scope notes, price or change items, customer next step) so nothing is missing later.',
        consistent_slow:
          'Keep your job-closeout habit, and shift the typing step from your kitchen table to an AI formatting prompt you review before heading home.',
      },
      aiByMaturity: {
        ad_hoc:
          'Paste one rough phone voice-note transcript into a free AI tool and ask it to separate internal job notes from a clean customer recap.',
        inconsistent:
          'Use a saved plain-English prompt that formats your four-part voice transcript into a tidy recap draft ready for your quick review.',
        consistent_slow:
          'Turn dictated job notes directly into structured scope summaries, invoice descriptions, and customer follow-up drafts in one pass.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'After your very next appointment or job stop, record a 30-second voice note before starting the truck.',
        inconsistent:
          'Write a four-word sticky note for your dash or phone: Saw, Did, Cost, Next.',
        consistent_slow:
          'Paste one rough job note from yesterday into a free AI chat and ask for a four-line customer recap with zero filler.',
      },
      communityPrompt:
        'Grab plain-English voice-to-recap prompt patterns inside the community and see how other owners keep customer details private.',
    },
    repeat_questions: {
      label: 'Re-typing repeat customer answers',
      processByMaturity: {
        ad_hoc:
          'Jot down the five questions customers ask you every single week (service area, ballpark pricing, scheduling lead time, prep steps, what is included).',
        inconsistent:
          'Put your scattered saved replies into one shared one-page answer sheet with clear boundaries on when to quote a range versus book a site visit.',
        consistent_slow:
          'Keep your standard answers accurate, and use AI only to tailor your approved facts to a customer’s specific message.',
      },
      aiByMaturity: {
        ad_hoc:
          'Talk through your five most common answers out loud and let AI clean the transcript into clear, friendly base replies you approve once.',
        inconsistent:
          'Use AI to tighten your existing notes into short text-length and email-length versions so you or your office stop improvising.',
        consistent_slow:
          'Paste a customer inquiry alongside your approved answer sheet so AI drafts a tailored reply using only your real policies.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'Open your recent texts or inbox and write down the three questions you typed out more than once this week.',
        inconsistent:
          'Pick your most frequent pricing or scheduling question and write one truthful three-sentence standard answer.',
        consistent_slow:
          'Test pairing one real customer question (with names removed) and your standard policy note inside a free AI chat.',
      },
      communityPrompt:
        'Inside the community, see how nontechnical owners build one-page reply playbooks that stay accurate and still sound human.',
    },
    team_handoffs: {
      label: 'Dropped crew or office handoffs',
      processByMaturity: {
        ad_hoc:
          'Do not add software yet. Pick the single handoff that breaks most often (quote-to-schedule, dispatch-to-crew, or job-done-to-invoice) and write the five required items on one page.',
        inconsistent:
          'Attach your checklist to the exact moment the handoff happens and assign one clear owner per step so nothing moves forward half-finished.',
        consistent_slow:
          'Keep your working handoff checklist, and speed up how rough field notes get formatted into the exact checklist fields your crew or office expects.',
      },
      aiByMaturity: {
        ad_hoc:
          'Describe a good job handoff out loud into a voice note, then use AI once to turn your spoken steps into a clean printable five-box checklist.',
        inconsistent:
          'Use AI to trim a long SOP nobody reads down into a short mobile-friendly checklist your crew will actually check off on a busy morning.',
        consistent_slow:
          'Paste rough intake or field notes into AI to populate your standard handoff summary so the office or crew gets clean info right away.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'Name the last job where a detail got dropped, and write down the one piece of info that never made it from person A to person B.',
        inconsistent:
          'Cut your messiest handoff note down to five must-have lines before a job counts as ready.',
        consistent_slow:
          'Test formatting one messy job intake note into your exact five-line crew brief using a saved prompt.',
      },
      communityPrompt:
        'Bring a messy crew or office handoff into the community to tighten the checklist before spending money on new field software.',
    },
    tool_overload: {
      label: 'Too many pitched AI tools',
      processByMaturity: {
        ad_hoc:
          'Pause every new software demo until you name one concrete weekly bottleneck and measure how you currently do that task by hand.',
        inconsistent:
          'List every subscription or AI tool you are paying for or considering, and match each one to a specific weekly task and owner.',
        consistent_slow:
          'Test your already-clear workflow inside a standard free AI chat first before paying for an industry-branded monthly wrapper.',
      },
      aiByMaturity: {
        ad_hoc:
          'Skip paid AI add-ons for now. Use a single free general AI account only after you pick one manual admin chore worth testing.',
        inconsistent:
          'Compare what a pitched $99/month wrapper actually does against a saved plain-English prompt in a tool you already own.',
        consistent_slow:
          'Run your documented workflow on a free or standard AI account for two weeks to prove whether specialized software adds anything real.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'Decline or pause any software trial sitting in your inbox until you pick one weekly admin chore to fix first.',
        inconsistent:
          'Check your last bank or card statement for software tools your business paid for last month without using.',
        consistent_slow:
          'Take one task a software rep promised to automate and test doing the drafting step in a free AI chat first.',
      },
      communityPrompt:
        'Ask inside the community before buying a pitched AI subscription so you get an honest, pitch-free look at simpler options.',
    },
  } as const;

export function resolveTopicToProblemId(
  topicIndex: string
): AssessmentProblemId | null {
  if (topicIndex in TOPIC_TO_PROBLEM_MAP) {
    return TOPIC_TO_PROBLEM_MAP[topicIndex as OperationalTopicId];
  }
  return null;
}

function buildPriorityGuidance(
  frequencyId: AssessmentFrequencyId,
  maturityId: AssessmentMaturityId
): { priorityLevel: string; prioritySummary: string } {
  if (frequencyId === 'most_days') {
    if (maturityId === 'consistent_slow') {
      return {
        priorityLevel: 'Ready for a fast AI drafting win',
        prioritySummary:
          'Because this shows up almost daily and your steps are already steady, handing the repetitive drafting step to AI should pay off right away without reworking your whole routine.',
      };
    }
    return {
      priorityLevel: 'High-priority process fix first',
      prioritySummary:
        'Because this hits most workdays without a steady routine yet, lock in a simple two-step habit on paper first. Adding software before the habit is set only creates faster clutter.',
    };
  }

  if (frequencyId === 'several_weekly') {
    if (maturityId === 'consistent_slow') {
      return {
        priorityLevel: 'Strong weekly time-saver',
        prioritySummary:
          'Your routine already works. Pairing it with one saved plain-English prompt can cut repetitive typing during busy weeks while keeping you in full review control.',
      };
    }
    return {
      priorityLevel: 'Tighten the weekly trigger, then assist with AI',
      prioritySummary:
        'This pops up often enough to drain your week. Anchor when and how the step happens first, then let AI draft the repeatable text.',
    };
  }

  // occasionally
  if (maturityId === 'consistent_slow') {
    return {
      priorityLevel: 'Light maintenance template',
      prioritySummary:
        'Since this only comes up occasionally and your process is clear, save one reusable prompt template for when you need it and keep focus on bigger daily leaks.',
    };
  }

  return {
    priorityLevel: 'Keep it simple, skip new software',
    prioritySummary:
      'Because this only happens occasionally, do not buy dedicated software for it. Write a short five-line checklist now so nobody has to reinvent it next time it appears.',
  };
}

export function buildAssessmentRecommendation(
  input: AssessmentInput
): AssessmentRecommendation {
  const playbook = PROBLEM_PLAYBOOKS[input.problemId];
  const { priorityLevel, prioritySummary } = buildPriorityGuidance(
    input.frequencyId,
    input.maturityId
  );

  return {
    problemId: input.problemId,
    problemLabel: playbook.label,
    priorityLevel,
    prioritySummary,
    processFix: playbook.processByMaturity[input.maturityId],
    aiAssist: playbook.aiByMaturity[input.maturityId],
    firstStepToday: playbook.firstStepByMaturity[input.maturityId],
    communityNextStep: playbook.communityPrompt,
  };
}

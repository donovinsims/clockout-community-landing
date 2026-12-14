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

export type AssessmentStage = 1 | 2 | 3 | 'result';

export interface AssessmentProblemOption {
  id: AssessmentProblemId;
  topicIndex: OperationalTopicId;
  shortLabel: string;
  description: string;
}

export interface AssessmentChoiceOption<T extends string> {
  id: T;
  label: string;
  shortLabel: string;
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
  privacyNote?: string;
  communityNextStep: string;
  ctaLabel: string;
  ctaHref: string;
}

export const ASSESSMENT_RESULT_CTA = {
  label: 'See what is inside',
  href: '#membership',
} as const;

export interface AssessmentFlowState {
  problemId: AssessmentProblemId | null;
  frequencyId: AssessmentFrequencyId | null;
  maturityId: AssessmentMaturityId | null;
  activeStage: AssessmentStage;
}

export type AssessmentFlowAction =
  | { type: 'select_problem'; problemId: AssessmentProblemId }
  | { type: 'select_frequency'; frequencyId: AssessmentFrequencyId }
  | { type: 'select_maturity'; maturityId: AssessmentMaturityId }
  | { type: 'go_to_stage'; stage: 1 | 2 | 3 }
  | { type: 'back' }
  | { type: 'reset' };

export const INITIAL_ASSESSMENT_FLOW_STATE: AssessmentFlowState = {
  problemId: null,
  frequencyId: null,
  maturityId: null,
  activeStage: 1,
};

export interface AssessmentStepperItem {
  stage: 1 | 2 | 3;
  stepNumber: '1' | '2' | '3';
  label: 'Bottleneck' | 'Frequency' | 'Routine';
  isActive: boolean;
  isCompleted: boolean;
  isUnlocked: boolean;
  selectedSummary: string | null;
  ariaLabel: string;
}

/**
 * Derives stable, fixed-width step descriptors for the 3-step segmented progress bar.
 * Visible labels stay concise ("Bottleneck", "Frequency", "Routine") so answering a step
 * never expands tab widths or causes multi-line wrapping, while full selected shortLabels
 * remain exposed to assistive technology via ariaLabel.
 */
export function buildAssessmentStepperItems(
  state: AssessmentFlowState
): readonly [
  AssessmentStepperItem,
  AssessmentStepperItem,
  AssessmentStepperItem,
] {
  const selectedProblem =
    ASSESSMENT_PROBLEMS.find((p) => p.id === state.problemId) ?? null;
  const selectedFrequency =
    ASSESSMENT_FREQUENCIES.find((f) => f.id === state.frequencyId) ?? null;
  const selectedMaturity =
    ASSESSMENT_MATURITIES.find((m) => m.id === state.maturityId) ?? null;

  const formatAriaLabel = (
    stepNumber: '1' | '2' | '3',
    label: string,
    summary: string | null
  ): string =>
    summary
      ? `Step ${stepNumber}: ${label}, ${summary}`
      : `Step ${stepNumber}: ${label}`;

  return [
    {
      stage: 1,
      stepNumber: '1',
      label: 'Bottleneck',
      isActive: state.activeStage === 1,
      isCompleted: selectedProblem !== null,
      isUnlocked: true,
      selectedSummary: selectedProblem?.shortLabel ?? null,
      ariaLabel: formatAriaLabel(
        '1',
        'Bottleneck',
        selectedProblem?.shortLabel ?? null
      ),
    },
    {
      stage: 2,
      stepNumber: '2',
      label: 'Frequency',
      isActive: state.activeStage === 2,
      isCompleted: selectedFrequency !== null,
      isUnlocked: selectedProblem !== null,
      selectedSummary: selectedFrequency?.shortLabel ?? null,
      ariaLabel: formatAriaLabel(
        '2',
        'Frequency',
        selectedFrequency?.shortLabel ?? null
      ),
    },
    {
      stage: 3,
      stepNumber: '3',
      label: 'Routine',
      isActive: state.activeStage === 3,
      isCompleted: selectedMaturity !== null,
      isUnlocked: selectedProblem !== null && selectedFrequency !== null,
      selectedSummary: selectedMaturity?.shortLabel ?? null,
      ariaLabel: formatAriaLabel(
        '3',
        'Routine',
        selectedMaturity?.shortLabel ?? null
      ),
    },
  ];
}

/**
 * Pure, deterministic state transition reducer for the 3-step bottleneck assessment.
 * - Choosing a DIFFERENT operational problem clears dependent frequency and maturity
 *   answers so recommendations are never generated from stale answers for another problem.
 * - Re-selecting the SAME operational problem preserves existing valid answers.
 * - Editing frequency for the same problem preserves an existing maturity selection
 *   and recalculates immediately when complete.
 * - Editing maturity retains problem and frequency and advances to the updated result.
 */
export function transitionAssessmentState(
  state: AssessmentFlowState,
  action: AssessmentFlowAction
): AssessmentFlowState {
  switch (action.type) {
    case 'select_problem': {
      if (state.problemId !== action.problemId) {
        return {
          problemId: action.problemId,
          frequencyId: null,
          maturityId: null,
          activeStage: 2,
        };
      }

      const nextStage: AssessmentStage =
        state.frequencyId && state.maturityId
          ? 'result'
          : state.frequencyId
            ? 3
            : 2;

      return {
        ...state,
        activeStage: nextStage,
      };
    }

    case 'select_frequency': {
      if (!state.problemId) {
        return state;
      }

      return {
        ...state,
        frequencyId: action.frequencyId,
        activeStage: state.maturityId ? 'result' : 3,
      };
    }

    case 'select_maturity': {
      if (!state.problemId || !state.frequencyId) {
        return state;
      }

      return {
        ...state,
        maturityId: action.maturityId,
        activeStage: 'result',
      };
    }

    case 'go_to_stage': {
      if (action.stage === 1) {
        return { ...state, activeStage: 1 };
      }
      if (action.stage === 2 && state.problemId) {
        return { ...state, activeStage: 2 };
      }
      if (action.stage === 3 && state.problemId && state.frequencyId) {
        return { ...state, activeStage: 3 };
      }
      return state;
    }

    case 'back': {
      if (state.activeStage === 'result') {
        return {
          ...state,
          activeStage: state.problemId && state.frequencyId ? 3 : 1,
        };
      }
      if (state.activeStage === 3) {
        return {
          ...state,
          activeStage: state.problemId ? 2 : 1,
        };
      }
      return {
        ...state,
        activeStage: 1,
      };
    }

    case 'reset': {
      return INITIAL_ASSESSMENT_FLOW_STATE;
    }
  }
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
    shortLabel: 'Missed calls while busy',
    description: 'Voicemail leads & slow callbacks',
  },
  {
    id: 'quiet_estimates',
    topicIndex: '02',
    shortLabel: 'Sent quotes going quiet',
    description: 'Open estimates without follow-up',
  },
  {
    id: 'evening_paperwork',
    topicIndex: '03',
    shortLabel: 'Notes and emails after dinner',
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
    shortLabel: 'Dropped team or office handoffs',
    description: 'Steps stuck in your head',
  },
  {
    id: 'tool_overload',
    topicIndex: '06',
    shortLabel: 'Sorting pitched AI software',
    description: 'What to skip vs. test first',
  },
] as const;

export const ASSESSMENT_FREQUENCIES: readonly AssessmentChoiceOption<AssessmentFrequencyId>[] =
  [
    {
      id: 'most_days',
      label: 'Most days',
      shortLabel: 'Most days',
      helper: 'Shows up almost every workday.',
    },
    {
      id: 'several_weekly',
      label: 'Several times a week',
      shortLabel: 'Several / week',
      helper: 'Regular friction during busy stretches.',
    },
    {
      id: 'occasionally',
      label: 'Occasionally',
      shortLabel: 'Occasionally',
      helper: 'Happens a few times a month or seasonally.',
    },
  ] as const;

export const ASSESSMENT_MATURITIES: readonly AssessmentChoiceOption<AssessmentMaturityId>[] =
  [
    {
      id: 'ad_hoc',
      label: 'No, I handle it as it happens',
      shortLabel: 'No set routine',
      helper: 'No written steps yet. Everything runs from memory.',
    },
    {
      id: 'inconsistent',
      label: "Sometimes, but it's inconsistent",
      shortLabel: 'Inconsistent routine',
      helper: 'We have a rough habit, but busy days knock it off track.',
    },
    {
      id: 'consistent_slow',
      label: 'Yes, but it takes too much time',
      shortLabel: 'Consistent, slow',
      helper: 'The steps are clear, just slow and repetitive to type out.',
    },
  ] as const;

interface ProblemPlaybook {
  label: string;
  processByMaturity: Record<AssessmentMaturityId, string>;
  aiByMaturity: Record<AssessmentMaturityId, string>;
  firstStepByMaturity: Record<AssessmentMaturityId, string>;
  privacyNote?: string;
  communityPrompt: string;
}

const PROBLEM_PLAYBOOKS: Readonly<Record<AssessmentProblemId, ProblemPlaybook>> =
  {
    missed_calls: {
      label: 'Missed calls while busy with customers',
      processByMaturity: {
        ad_hoc:
          'Write down the three facts you need from every caller: name, town or service area, and what needs attention. Set that intake habit before buying phone software.',
        inconsistent:
          'Anchor callbacks to two fixed daily check-ins (midday and late afternoon) and use one plain missed-call text reply so callers know when to expect you.',
        consistent_slow:
          'Keep your current intake routine, and shorten manual review by turning anonymized voicemail notes into a short three-line callback brief.',
      },
      aiByMaturity: {
        ad_hoc:
          'Use a general AI tool once to tighten a friendly, plain-English missed-call text template you can save on your phone.',
        inconsistent:
          'Summarize rough call notes (after removing caller names, phone numbers, and street addresses) into urgency and service need, or use business phone tools with privacy controls.',
        consistent_slow:
          'Draft a callback text confirming your next open appointment window from anonymized intake notes, then review it before sending.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'Save one two-sentence missed-call text reply on your phone asking what they need help with and their town.',
        inconsistent:
          'Block 15 minutes right after lunch tomorrow so midday voicemails do not wait until evening.',
        consistent_slow:
          'Draft one reusable three-bullet intake summary prompt using fictional sample notes to test the format.',
      },
      privacyNote:
        'Privacy reminder: Strip caller names, phone numbers, and street addresses before pasting notes into public AI tools, or use approved business tools with privacy controls.',
      communityPrompt:
        'Inside the community, compare missed-call text templates and intake habits with other Stateline owners before paying for phone add-ons.',
    },
    quiet_estimates: {
      label: 'Sent quotes and proposals going quiet',
      processByMaturity: {
        ad_hoc:
          'Start one simple open-quotes list with three columns: customer, date sent, and next check-in date. AI cannot rescue quotes you cannot track in one place.',
        inconsistent:
          'Set a steady 3-day and 7-day follow-up rule tied to two short calendar blocks (Tuesday and Friday mornings) so open quotes do not drift.',
        consistent_slow:
          'Keep your follow-up schedule as-is, and stop rewriting every check-in message from scratch when reviewing open proposals.',
      },
      aiByMaturity: {
        ad_hoc:
          'Use AI to draft two low-pressure check-in templates (a Day 3 scope question and a Day 7 schedule check) that sound like you rather than a sales script.',
        inconsistent:
          'Turn anonymized scope notes into a personalized two-sentence check-in draft during your Tuesday or Friday review block.',
        consistent_slow:
          'Draft concise follow-up messages from general scope notes, then add private customer details and review each message yourself before sending.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'List the last three estimates or proposals you sent that have not replied yet, along with the date each went out.',
        inconsistent:
          'Put two 15-minute blocks on this week’s calendar (Tuesday and Friday morning) reserved only for open quotes.',
        consistent_slow:
          'Take one open quote, remove the customer’s personal details, and test a prompt that drafts a two-sentence check-in.',
      },
      privacyNote:
        'Privacy reminder: Omit customer names, addresses, and confidential bid details when drafting in public AI tools, or use business tools with privacy controls.',
      communityPrompt:
        'Bring an anonymized open-quote scenario into the community for practical feedback on follow-up wording.',
    },
    evening_paperwork: {
      label: 'Catching up on notes and emails after dinner',
      processByMaturity: {
        ad_hoc:
          'Replace late-night memory recall with a short voice note recorded right after finishing an appointment or stop: what you found, what you did, and next steps.',
        inconsistent:
          'Follow the same four-part note order every time (found, completed, quoted price or scope change, next step) so nothing has to be reconstructed at night.',
        consistent_slow:
          'Keep your closeout habit, and use a saved plain-English formatting prompt so you only review and send rather than typing from scratch.',
      },
      aiByMaturity: {
        ad_hoc:
          'Test turning one anonymized voice-note transcript into separate internal notes and a clean customer recap draft.',
        inconsistent:
          'Pair your four-part note structure with one saved prompt that formats a clear recap draft for your review.',
        consistent_slow:
          'Format anonymized closeout notes into scope summaries and customer follow-up drafts, then verify every number and detail before sending.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'After your next appointment or job stop, record a 20-second voice recap for yourself before moving to the next task.',
        inconsistent:
          'Write a four-word cue card for your desk or vehicle: Found, Did, Price, Next.',
        consistent_slow:
          'Take one rough note from yesterday, strip personal customer identifiers, and test formatting a four-line customer recap.',
      },
      privacyNote:
        'Privacy reminder: Never include private customer names, addresses, or financial records in public AI prompts; add identifying details after reviewing the draft.',
      communityPrompt:
        'Explore voice-to-recap prompt examples inside the community and see how local owners keep customer details protected.',
    },
    repeat_questions: {
      label: 'Re-typing repeat customer answers',
      processByMaturity: {
        ad_hoc:
          'Write down the five questions customers ask every week (service area, typical pricing ranges, lead times, prep steps, and what is included).',
        inconsistent:
          'Gather scattered saved replies into one one-page answer sheet with clear rules on when to share a range versus book an evaluation.',
        consistent_slow:
          'Keep your approved answer sheet as the source of truth, and use AI only to adapt those verified facts to a specific question.',
      },
      aiByMaturity: {
        ad_hoc:
          'Speak your five most common answers out loud and let AI help organize the transcript into clear base replies you approve once.',
        inconsistent:
          'Tighten your rough policy notes into short text-length and email-length versions so you or your staff do not have to improvise.',
        consistent_slow:
          'Pair an anonymized customer question with your approved answer sheet so AI drafts a reply using only your real policies.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'Check your recent texts or inbox and jot down three questions you typed out more than once this week.',
        inconsistent:
          'Choose your most common pricing or scheduling question and write one accurate three-sentence standard answer.',
        consistent_slow:
          'Pair one recent inquiry (with customer names and contact details removed) with your standard policy note to test a tailored draft.',
      },
      privacyNote:
        'Privacy reminder: Remove customer names, emails, and phone numbers before pasting inquiries into public AI tools, or use business tools with privacy controls.',
      communityPrompt:
        'Inside the community, see how nontechnical owners build one-page reply sheets that stay accurate and still sound personal.',
    },
    team_handoffs: {
      label: 'Details dropping between field, shop, and office',
      processByMaturity: {
        ad_hoc:
          'Skip new software first. Pick the single handoff that breaks most often (quote-to-schedule, intake-to-team, or work-done-to-invoice) and write five required items on one page.',
        inconsistent:
          'Attach that five-item checklist to the exact moment the handoff happens and assign one clear owner so work does not move forward half-complete.',
        consistent_slow:
          'Keep your working handoff checklist, and speed up how rough intake notes get formatted into the five fields your team expects.',
      },
      aiByMaturity: {
        ad_hoc:
          'Talk through what a complete handoff needs in a voice note, then use AI once to turn your spoken list into a clean printable five-item checklist.',
        inconsistent:
          'Trim a long procedure nobody reads into a short mobile-friendly checklist your team can actually review on a busy morning.',
        consistent_slow:
          'Format anonymized job or intake notes into your standard five-line handoff brief, or use internal business tools with privacy controls.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'Recall the last handoff where a detail slipped, and write down the exact piece of information that went missing.',
        inconsistent:
          'Cut your messiest handoff note down to five must-have lines before a job or appointment counts as ready.',
        consistent_slow:
          'Test formatting one anonymized intake note into your exact five-line team brief using a saved prompt.',
      },
      privacyNote:
        'Privacy reminder: Keep private customer addresses, access codes, and employee or financial details out of public AI tools.',
      communityPrompt:
        'Bring an anonymized team or office handoff into the community to sharpen the checklist before buying new operations software.',
    },
    tool_overload: {
      label: 'Sorting through pitched AI software',
      processByMaturity: {
        ad_hoc:
          'Pause new software demos until you pick one concrete weekly bottleneck and write down how that task works by hand today.',
        inconsistent:
          'List the subscriptions or AI tools you already pay for or are considering, and match each one to a specific weekly task and owner.',
        consistent_slow:
          'Test your documented workflow in a tool you already use for two weeks before committing to a specialized monthly subscription.',
      },
      aiByMaturity: {
        ad_hoc:
          'Hold off on paid AI add-ons until you identify one repetitive drafting or summarizing step worth testing.',
        inconsistent:
          'Check whether a simpler workflow or a saved plain-English prompt in an existing tool solves the core bottleneck before adding new software.',
        consistent_slow:
          'Compare two weeks of running your clear workflow with a simple prompt against what a specialized subscription actually adds, including data-privacy controls.',
      },
      firstStepByMaturity: {
        ad_hoc:
          'Pause any software trial sitting in your inbox until you choose one weekly admin bottleneck to tighten first.',
        inconsistent:
          'Review your last statement for software subscriptions your business paid for last month without actively using.',
        consistent_slow:
          'Write down the three must-have criteria any paid tool would need to beat your manual checklist and saved prompt.',
      },
      communityPrompt:
        'Ask inside the community before committing to a pitched AI tool to compare practical, lower-complexity alternatives with local peers.',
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
        priorityLevel: 'Good candidate for assisted drafting',
        prioritySummary:
          'Because this comes up most workdays and your steps are already consistent, testing AI on the repetitive drafting piece is a practical starting point while you still review every draft.',
      };
    }
    return {
      priorityLevel: 'Start with a simple process habit',
      prioritySummary:
        'Because this shows up most workdays without a steady routine yet, set a simple two-step habit on paper first. Adding software before the routine is clear usually creates extra cleanup.',
    };
  }

  if (frequencyId === 'several_weekly') {
    if (maturityId === 'consistent_slow') {
      return {
        priorityLevel: 'Practical weekly drafting candidate',
        prioritySummary:
          'Your routine already has structure. Pairing it with one saved plain-English prompt can help trim repetitive typing during busy weeks while keeping you in review control.',
      };
    }
    return {
      priorityLevel: 'Steady the weekly trigger first',
      prioritySummary:
        'This comes up often enough to interrupt your week. Anchor when and how the step happens first, then use AI to help draft the repeatable text.',
    };
  }

  // occasionally
  if (maturityId === 'consistent_slow') {
    return {
      priorityLevel: 'Keep one reusable prompt on hand',
      prioritySummary:
        'Since this only comes up occasionally and your steps are clear, a single saved prompt template may be plenty while you focus on more frequent bottlenecks.',
    };
  }

  return {
    priorityLevel: 'Keep it simple, skip new software',
    prioritySummary:
      'Because this happens occasionally, dedicated software is rarely worth the complexity. A short five-line checklist keeps the steps clear next time it comes up.',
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
    ...(playbook.privacyNote ? { privacyNote: playbook.privacyNote } : {}),
    communityNextStep: playbook.communityPrompt,
    ctaLabel: ASSESSMENT_RESULT_CTA.label,
    ctaHref: ASSESSMENT_RESULT_CTA.href,
  };
}

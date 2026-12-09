// Original fictional teaching dialogue. Answers express a learner's plan;
// this lesson never administers treatment or simulates patient recovery.
export const lesson = {
  id: 'urine-output-first-report',
  title: 'A small bag. A useful report.',
  subtitle: 'Quick Tip · Urine output · First-year practice',
  steps: [
    {
      id: 'make-the-number-useful',
      scene: 'timeline',
      message: 'Let’s put the amount in context. Alex is an 80 kg adult. Measured catheter output from 9 AM to noon is 60 mL.',
      question: 'How would you describe that output?',
      choices: [
        {
          id: 'amount-only',
          label: '60 mL sounds fine on its own',
          correct: false,
          why: 'The amount needs a time interval. Here, 60 ÷ 3 is 20 mL/hour. That is a low trend to assess and report, not something to dismiss from the bag alone.',
        },
        {
          id: 'rate-and-context',
          label: '20 mL/hour—a low trend to assess and report',
          correct: true,
          why: 'Yes. 60 ÷ 3 is 20 mL/hour; divided by 80 kg, that is 0.25 mL/kg/hour. Pair the trend with the patient’s condition and prior measurements.',
        },
        {
          id: 'diagnose-from-three-hours',
          label: 'Three hours proves acute kidney injury',
          correct: false,
          why: 'This short urine interval alone does not establish acute kidney injury. The KDIGO urine criterion uses at least 6 hours; creatinine criteria can also matter. Do not wait for a diagnostic threshold to seek help.',
        },
      ],
      takeaway: 'Report the amount AND the time. A diagnostic duration is not a reason to delay assessment.',
    },
    {
      id: 'patient-before-troubleshooting',
      scene: 'assessment',
      message: 'At the bedside, Alex says, “I feel dizzy.” Current observations are BP 86/50 and heart rate 112. We need help with the patient, too.',
      question: 'What would you do first?',
      choices: [
        {
          id: 'escalate-and-assess',
          label: 'Call my preceptor and urgent team; assess Alex',
          correct: true,
          why: 'Yes—use the local urgent-response pathway now and assess together. Check for kinked tubing and a bag below the bladder while keeping drainage closed; that check must not delay help.',
        },
        {
          id: 'troubleshoot-first',
          label: 'Finish troubleshooting the catheter before calling',
          correct: false,
          why: 'Pause there. Dizziness with this low BP needs prompt escalation. Get help and assess Alex now; a drainage check can happen alongside that, without opening the system.',
        },
        {
          id: 'wait-six-hours',
          label: 'Wait until six hours of low output are recorded',
          correct: false,
          why: 'Six hours belongs to an AKI definition, not a waiting rule. Alex’s current symptoms and observations are enough to call for urgent help now.',
        },
      ],
      takeaway: 'Assess and escalate together. Equipment troubleshooting must not hold up help for an unstable patient.',
    },
    {
      id: 'give-a-useful-report',
      scene: 'report',
      message: 'You’re calling for urgent bedside review. We know the urine interval, weight, symptoms and vital signs. The drainage check is still in progress—say that honestly.',
      question: 'What should your report lead with?',
      choices: [
        {
          id: 'number-without-context',
          label: '“There’s 60 mL in the bag.”',
          correct: false,
          why: 'Add the interval and why you are concerned now: 60 mL over 3 hours, dizziness, BP 86/50 and heart rate 112. Ask for urgent bedside review.',
        },
        {
          id: 'automatic-bolus',
          label: '“The urine is low, so I’ll give a fluid bolus.”',
          correct: false,
          why: 'Hold that plan. Low output does not identify the cause or prove fluids are appropriate. Report the findings and obtain an assessed, authorized plan with your preceptor and team.',
        },
        {
          id: 'context-and-request',
          label: 'Urine interval + current concern + urgent review',
          correct: true,
          why: '“Alex, 80 kg, has 60 mL over 3 hours—20 mL/hour. Alex is dizzy, BP 86/50, heart rate 112. The drainage check is in progress. I need urgent bedside review.”',
        },
      ],
      takeaway: 'A useful report connects the trend to the patient and asks for the next review. Keep reassessing with the team.',
    },
  ],
  sources: [
    {
      title: 'CDC: closed urinary drainage and unobstructed flow (III.A–B)',
      url: 'https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html',
    },
    {
      title: 'KDIGO 2012 AKI guideline: definition and evaluation (2.1–2.3)',
      url: 'https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf',
    },
    {
      title: 'NICE CG50: concern and local response to deterioration (1.8–1.11)',
      url: 'https://www.nice.org.uk/guidance/cg50/chapter/recommendations',
    },
  ],
};

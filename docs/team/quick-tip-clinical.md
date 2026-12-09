# Quick Tip: urine-output reporting — source review

Reviewed December 9, 2026. Owner: clinical/source-review subagent. Scope: original `mobile/lesson.mjs` content for a first-year learner/preceptor conversation. Root owns UI/integration; the engine agent owns learner-progress state and tests. This is source-informed educational design, not clinician, educator, facility or manufacturer validation.

## Authored case and decisions

The fictional adult Alex weighs 80 kg and has measured catheter output of 60 mL from 9 AM to noon. Arithmetic: 60 / 3 = 20 mL/hour; 20 / 80 = 0.25 mL/kg/hour. Three decisions teach context, urgent assessment/escalation and a useful report.

Dizziness, BP 86/50 and heart rate 112 are explicitly supplied current observations in the second scene. They are not caused by elapsed reading time, an answer, a catheter check or a diagnosis inferred from urine output. They support this case's urgent bedside review; the lesson does not assign a universal emergency-call threshold or diagnose a cause. It uses the learner's preceptor and local urgent-response pathway.

The final report honestly says the drainage check is in progress. No unknown patency, completed examination, laboratory result, team arrival, treatment or recovery is invented. Correct answers describe a learner's proposed response; wrong answers produce coaching before action and do not enact a fluid bolus or catheter manipulation. There is no treatment engine.

## Primary sources inspected

| Source | Scope used |
| --- | --- |
| [CDC CAUTI summary](https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html), III.A and III.B.1–2 | Preserve closed drainage, look for kinks and keep the bag below the bladder. These checks accompany care; they are not a reason to postpone urgent help. |
| [KDIGO 2012 AKI guideline](https://kdigo.org/wp-content/uploads/2016/10/KDIGO-2012-AKI-Guideline-English.pdf), 2.1.1, 2.2.3 and 2.3.1, printed pp. 8–9 and 19 | The urine diagnostic criterion includes output below 0.5 mL/kg/hour for 6 hours; creatinine criteria are alternatives. Three hours of urine data alone does not establish AKI. Interpret observations with risk, course and assessment rather than declaring a cause. |
| [NICE CG50 recommendations](https://www.nice.org.uk/guidance/cg50/chapter/recommendations), 1.8–1.11 | Clinical concern can trigger a response, with escalation arrangements agreed locally. The case's symptomatic low BP supports urgent assessment without waiting for a complete drainage check or diagnostic duration. |

The [KDIGO AKI/AKD update page](https://kdigo.org/guidelines/acute-kidney-injury/) currently describes publication preparation following public review and lists a 2027 public-review summary alongside the final 2012 guideline. Draft updates were not treated as final guidance. The lesson names its 2012 source explicitly.

## Clinical boundaries

- Six hours is a diagnostic duration, never a waiting instruction. A concerning shorter trend can be assessed/reported immediately; an unstable patient needs prompt escalation.
- Low output alone does not prove dehydration, obstruction or AKI, and does not authorize a fluid bolus. The lesson obtains an assessed, authorized plan with the team instead of teaching a treatment sequence.
- The drainage check stays closed. No irrigation, disconnection, invasive correction or catheter replacement is taught.
- Learner answers, feedback, animations and completion do not administer treatment or improve physiological observations. No speed, diagnosis or nursing-competency grade is claimed.
- The scenario is separate from Evelyn's existing episode and its historical urine output. Earlier game modes, source and saves are outside this file's scope.

## Verification and integration acceptance

`node --check mobile/lesson.mjs` and a data-contract check passed: named export, three uniquely identified steps, three uniquely identified choices per step, one correct choice each, permitted scene names, nonempty coaching/takeaways and valid HTTPS sources. The engine agent owns behavioral testing; root and independent QA own phone layout and playable acceptance. Clinical content has no source-review blocker. UI must keep coaching visible before retry/progression and preserve access to the lesson's sources. Actual first-year learner comprehension and clinical educator review remain unverified.

# Cinematic Evelyn episode — clinical/source review

Owner: clinical-review subagent. Scope: the new story presentation and engine.
Baseline reviewed: `AGENTS.md`, `docs/PROJECT_RECORD.md`, `pocket-engine.js` and the
existing clinical review history. Entropy Quest is outside this review.

This is source-informed development review. It is not facility, educator or
manufacturer approval, a complete treatment protocol, or a competency assessment.

## Evidence retained

The fictional case remains Evelyn Reed, 78, with suspected septic shock, initial
infection/fluid care underway, low pressure and poor perfusion. Existing obtained
findings are MAP 54, HR 118, RR 26, SpO₂ 94% and 18 mL urine from the previous hour.
The case's active prescription uses norepinephrine 16 mcg/mL (4 mg/250 mL D5W), a
verified systemic IV, a locked pump and an individualized MAP goal of 65. These
are authored case facts, not universal instructions for every patient or shock
cause. Cinematic presentation does not create additional clinical findings.

Primary material reopened for this review:

| Primary reference | Inspected scope | Application |
| --- | --- | --- |
| [SCCM SSC 2026](https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026) | Vasopressor route recommendation/remarks; older-adult MAP recommendation | Appropriate initial peripheral support need not wait for central access. The guidance does not establish one peripheral duration or concentration threshold. The retained MAP goal is explicitly this case's order. |
| [Baxter norepinephrine label](https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6363e9b4-29df-4553-904d-a563e5adda6e) | February 6, 2026 label; sections 2.1, 3 and 5.1 | The retained D5W premix strength is labeled. Large-vein access, site/free-flow and extravasation observation remain relevant; the concentration alone does not mandate a universal central-line rule. No new dose or administration regimen is added. |

## Required presentation and state behavior

- Reading the report and moving the camera change presentation only. Mental state,
  airway/breathing, perfusion and pressure validation require explicit assessment
  choices. A report finding remains identified as report/last-obtained information.
- HELP is available before routine checks and throughout the episode. A judgment
  question cannot delay access to help. The selected concern depends on the
  bedside findings and case context; MAP alone does not diagnose the shock cause.
- Starting support requires explicit patient/allergy/order, correct premix,
  systemic line/access/site and locked-pump verification. These may be one clearly
  labeled verification action when the full case setup is visible beside it. Needed support does not
  wait for A-line preparation. A narrative cut does not perform these checks.
- Reassessment is an explicit obtained event during continuing support. The authored
  transition identifies a later follow-up; it does not obtain results. The scripted recheck may
  reveal MAP 66 and HR 106 with more ready responses; urine remains historical.
  The ending retains support, monitoring, IV-site checks and team review.
- No mask, oxygen change, titration, fluid order, arrest response or independent
  insertion is inferred from an illustration. Any later addition needs its own
  facts, authority and review. The present review does not revalidate old modes.

## Candidate review status

Reviewed the actual `story-engine.js` and `story-game.js` candidate, including
source bindings to the visible UI. No remaining blocking clinical-content or
state-sequence mismatch was found after these concrete fixes:

- The report no longer implies help is already arriving before a call. HELP is
  available at the report, and an explicit escalation choice also calls the team.
- Four assessment choices obtain the retained findings. The report, camera and
  narration cannot complete them or start treatment. Wrong priority choices give
  a local retry without invented injury, delay or vital-sign effects.
- The response UI now renders all four case-verification fact lines before the
  explicit **Verify checks + start prescription** action. Review-only and camera
  changes leave support off. The bundle is an abstraction of checks, not a dosing
  exercise or evidence of medication-administration competence.
- HUD and illustrated monitor labels distinguish handoff report, validated check
  and obtained recheck. ART remains unavailable; this story does not place a line.
- The patient recheck now reports obtained responsiveness, air movement and
  IV-site findings instead of merely instructing another assessment after marking
  it complete. The eyes change only after this explicit check. The separate
  pressure action obtains MAP 66/HR 106; a camera cut does not update either value.
- Either recheck order is accepted. Completion requires both, continued verified
  support and an ongoing-care handoff. Historical urine stays 18 mL. A better
  pressure never marks shock resolved.

Independent checks: `node --test tests/story-engine.test.mjs` passed 13/13;
`node --check` passed for the story engine and UI. These are behavior/syntax
checks, not a physical-phone playtest or clinical validation. The independent QA
reviewer was asked to verify that all response facts fit and remain readable at
both 390×844 and 320×568. Browser layout, hands-on enjoyment, voice quality and
facility/educator approval are outside this source-review conclusion.

# Guided Evelyn story — clinical/source review

Owner: clinical-review subagent. Scope: guided questions and explicit bundled
actions in `story-guide.js`, with the UI presentation that calls them.

The retained authored case, medication/access facts and source basis are recorded
in [story-clinical.md](story-clinical.md). This iteration adds no dosing regimen,
device sequence, diagnosis, oxygen intervention or physiological model. The
review is a source-informed implementation check, not clinical validation,
facility approval or a competency assessment.

## Acceptance criteria

- Each decision screen asks a clear question and shows choices that describe the
  actions the learner authorizes. The combined **Call help + assess Evelyn**
  choice explicitly includes mental state, airway/breathing, perfusion and
  pressure validation. A result montage presents those obtained findings; moving
  through the montage cannot obtain new findings or start treatment.
- HELP remains available before routine decisions and during result presentation.
  Showing a colleague or narrating a scene does not falsely mark help called.
- The support choice retains visible patient/allergy/order, premix, systemic-IV
  patency/site and locked-pump checks. Only an explicit verification/start choice
  may start the case's prescribed support; no A-line prerequisite is introduced.
- The follow-up explicitly authorizes a fresh patient/IV-site check and a new
  pressure/HR measurement. Entering the later scene or advancing a result does not
  create a treatment response. Obtained scripted MAP 66/HR 106 remain distinct
  from the earlier 54/118, and urine stays 18 mL from the previous hour.
- Improved responsiveness is tied to the acquired patient recheck, not idle time,
  music, narration or camera motion. The ending retains continued support and
  review rather than declaring resolved shock. ART remains unavailable here.
- Incorrect choices allow local retry without changing patient physiology or
  deleting acquired work. Restore/replay keeps the story's separate save scope.

## Implementation review

Reviewed the actual adapter and integrated `story-game.js`. No blocking
clinical-content or clinical-state-sequence mismatch was found:

- The initial choice names all four assessment domains and the HELP call. Its
  action operates on a validated draft through the original engine, then commits
  acquired findings before returning detached presentation snapshots.
- Follow-up explicitly bundles the patient/IV-site and pressure checks. No
  medication verification, support start or response is inferred from playing
  a montage. The adapter preserves original prerequisite gates and old partial
  saves; repeated bundles cannot manufacture additional work.
- The UI renders the guided question separately from short case context. The
  prescription screen still shows the four verification fact lines before the
  explicit start action. Report/validated/recheck labels and unavailable ART
  remain bound to the displayed evidence.
- HELP is available on the welcome screen, active questions and montage. It
  cancels presentation and calls the live engine action. Pause, skip, replay and
  page hiding also cancel pending presentation; they perform no clinical work.
  Saving during presentation stores the already-acquired encounter state.
- Incorrect choices preserve acquired work and patient values. The handoff stays
  conditional on the explicit verified support and obtained follow-up, retains
  previous-hour urine, and does not declare shock resolved.

Independent checks: `node --test tests/story-guide.test.mjs` passed 11/11;
`node --check` passed for the adapter and integrated story UI. These verify code
behavior and syntax, not physical-phone usability or clinical validation.
The earlier primary-source scope is unchanged. Narration audio quality,
pronunciation, final phone layout and physical-phone comfort remain outside this
source-review conclusion.

One minor presentation wording correction was requested during review: the
montage skip button must describe returning to the question, since it does not
open a complete findings list. This does not alter the acquired clinical state.

Integration follow-up: skip now reads “Back to the question”; the requested wording correction is implemented.

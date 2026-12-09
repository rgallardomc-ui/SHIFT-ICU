# Quick Tip native prototype — independent QA

Date: December 9, 2026. Owner: independent QA agent. Integration owner: root.

## Scope and result

Reviewed `mobile/App.js`, `mobile/lesson.mjs`, `mobile/lesson-engine.mjs`, the project instructions and record. Exercised the Expo **web export** in the cloud Chrome browser through an ignored local iframe fixture at 390×844 and 320×568. No implementation files were edited by QA.

**Partial browser acceptance, not a completed native-phone pass.** The first question and a local retry were playable. A compact coaching visibility defect was reproduced and fixed by the integrator; the fix was source-reviewed but could not be retested after a preview interruption described below. Full three-decision completion, replay, browser save/resume, and completed interruption checks remain unverified in the UI.

## Browser observations

- At 390×844 the home screen, primary start action, and all three first-question replies were visible. The first-question document measured exactly 390×844, with no document overflow. The screenshot showed a readable portrait lesson with a preceptor, illustration, one question, and fixed support controls. No walking or navigation arrows were present.
- At 320×568 the document measured exactly 320×568. The conversation used its intended internal vertical scrolling; the header and Ask Maya / Voice / Sources footer remained visible. This is a scrolling conversation, not the older one-screen bedside workspace. Initial controls and settings were inspected, not every later compact scene.
- Measured controls: Pause 56×44; first replies 350×50 at 390px; footer controls 65×48; Back to chat 93.3×44; compact settings controls 272×50. No measured interactive target was below 44px. This is not an exhaustive native touch audit.
- Selecting “60 mL sounds fine on its own” retained question 1/3, displayed the chosen reply and specific coaching, and stated that nothing was done to the patient. Selecting the other incorrect reply also retained 1/3 and replaced the coaching. Selecting the correct 20 mL/hour reply then opened the explanation at 1/3; it did not immediately skip to question 2.
- **Defect reproduced:** on compact size, choosing another wrong answer while scrolled to the replies left the new coaching heading at y=-10, above the visible conversation. The screenshot showed only the end of the explanation above the replies. This could conceal the reason for the correction.
- **Integrator fix reviewed in source:** the scroll/fade effect now depends on `run.history.length`; wrong-answer feedback removes the decorative scene and retains the original situation text below the coaching. The updated web export was reported successful by the integrator. Visual retest is still required.
- Pause opened “Your place is kept” during the first correct explanation. Compact settings, the return control, voice caveat and reduced-motion button fit the viewport. Motion changed from gentle to reduced. The source stops the scene loop in reduced mode; continuous animation cessation was not independently measured.
- Voice could be enabled and disabled. “Test voice” visibly returned **“Voice unavailable. You can keep reading.”** in this browser. No successful audible playback or native iPhone sound is claimed.
- Pause was opened promptly during the correct explanation and stayed open for more than 24 seconds by tool-side elapsed measurement. The browser interruption prevented the return action and state inspection afterward. This does **not** establish that the timer cancellation/resume acceptance passed.

## Preview interruption

The integrator's fresh Expo export removed the temporary `mobile/dist/phone-check.html` fixture while the browser was open. A subsequent return click and accessibility read were rejected by the browser URL policy because the current frame/page protocol was not allowed. QA confirmed the fixture was missing on disk, restored the same authorized local fixture, and attempted one reload of the same approved HTTP URL. The policy denial remained. Browser work stopped; no alternate browser surface, security change or policy workaround was used.

Screenshots of the initial 390px lesson, compact wrong-answer state and compact settings were visually inspected in tool output. No permanent screenshot artifact was captured before the interruption.

## Independent automated verification

- `npm test`: **183/183 passed**, zero failures.
- `node --check mobile/lesson.mjs`: passed.
- `node --check mobile/lesson-engine.mjs`: passed.
- `git diff --check`: passed.
- The existing Quick Tip tests cover every incorrect choice staying local, retry, all three correct decisions and completion, save roundtrips at each state, forged progress rejection and restart independence.
- Code review confirms a separate `shift-icu-quick-tip-v1` save key and learner-only state. Old `dist/` modes and save keys were not changed by this prototype or QA. Prior game browser tests are not evidence for native app behavior.
- The integrator reported successful Expo web and iOS Hermes bundle exports. QA did not run or launch an iOS app.

## Remaining acceptance before a complete playable claim

1. Retest the final compact wrong-answer feedback placement.
2. Finish all three decisions and replay through the actual UI, including the two later scenes at compact width.
3. Confirm Pause and Ask Maya cancel the auto-explanation timer, then resume without skipped progress or overlapping narration.
4. Reload partial and completed lessons and confirm the intended saved state and resume entry.
5. Open and return from Sources, including source-link behavior, and inspect the final target sizes.
6. Test actual iPhone layout, safe areas, text scaling, interruptions, silent-mode/audio behavior and comfort. Web-export measurements and bundle compilation do not establish these.

No claim of human enjoyment, clinical validation, facility endorsement, native audibility or successful Expo Snack publication is made.
